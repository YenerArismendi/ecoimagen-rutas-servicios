import { useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Flag,
  GitFork,
  Layers,
  ListChecks,
  MapPin,
  RotateCcw,
  Siren,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  FlowDetailBlock,
  FlowNodeContract,
  SedeCode,
  SedeInfo,
} from '../../contracts/flowchart.contract';
import { resolveNodePalette } from '../../data/node-palettes.data';
import { CategoryIcon } from '../../shared/ui/CategoryIcon';
import { StageBlockRenderer } from './StageBlockRenderer';

interface ExpandedNodeStageProps {
  readonly open: boolean;
  readonly node: FlowNodeContract;
  readonly breadcrumbs: readonly FlowNodeContract[];
  readonly stageTrailNodes: readonly FlowNodeContract[];
  readonly childrenNodes: readonly FlowNodeContract[];
  readonly sedes: readonly SedeInfo[];
  readonly activeSede: SedeCode | null;
  readonly isBlueTheme: boolean;
  readonly onToggleSede: (code: SedeCode) => void;
  readonly onClose: () => void;
  readonly onPopStage: () => void;
  readonly onSelectTrailIndex: (index: number) => void;
  readonly onJumpToNode: (nodeId: string) => void;
  readonly onNavigateBreadcrumb: (nodeId: string) => void;
  readonly onStepGuided: (direction: 1 | -1) => void;
}

interface OutlineItem {
  readonly blockIndex: number;
  readonly label: string;
  readonly kind: 'step' | 'milestone' | 'decision' | 'semaphore' | 'emergency' | 'modules';
  readonly badge?: string;
}

function countServicesInBlocks(blocks: readonly FlowDetailBlock[]): number {
  let total = 0;
  for (const b of blocks) {
    if (b.kind === 'step' && b.serviceGroups) {
      for (const sg of b.serviceGroups) total += sg.items.length;
    } else if (b.kind === 'lifeCourses') {
      for (const st of b.stages) {
        for (const sg of st.groups) total += sg.items.length;
      }
    } else if (b.kind === 'riskSemaphore') {
      for (const lv of b.levels) {
        total +=
          lv.controls.length +
          (lv.followUpExams?.length ?? 0) +
          (lv.extendedStudies?.length ?? 0) +
          (lv.specialists?.length ?? 0);
      }
    } else if (b.kind === 'accordionModules') {
      for (const m of b.modules) total += countServicesInBlocks(m.blocks);
    } else if (b.kind === 'urgentOutcome' && b.services) {
      total += b.services.length;
    }
  }
  return total;
}

function buildBlockOutline(blocks: readonly FlowDetailBlock[]): OutlineItem[] {
  const outline: OutlineItem[] = [];
  blocks.forEach((b, idx) => {
    if (b.kind === 'emergency') {
      outline.push({
        blockIndex: idx,
        label: 'Alerta de emergencia',
        kind: 'emergency',
      });
    } else if (b.kind === 'step') {
      outline.push({
        blockIndex: idx,
        label: b.title,
        kind: 'step',
        badge:
          b.stepNumber !== undefined
            ? String(b.stepNumber).padStart(2, '0')
            : undefined,
      });
    } else if (b.kind === 'milestone') {
      outline.push({
        blockIndex: idx,
        label: b.title,
        kind: 'milestone',
      });
    } else if (b.kind === 'decision') {
      outline.push({
        blockIndex: idx,
        label: b.question,
        kind: 'decision',
      });
    } else if (b.kind === 'riskSemaphore') {
      outline.push({
        blockIndex: idx,
        label: b.title,
        kind: 'semaphore',
      });
    } else if (b.kind === 'accordionModules') {
      outline.push({
        blockIndex: idx,
        label: b.title ?? 'Módulos interactivos',
        kind: 'modules',
      });
    } else if (b.kind === 'urgentOutcome') {
      outline.push({
        blockIndex: idx,
        label: 'Remisión a urgencias',
        kind: 'emergency',
      });
    }
  });
  return outline;
}

export function ExpandedNodeStage({
  open,
  node,
  breadcrumbs,
  stageTrailNodes,
  childrenNodes,
  sedes,
  activeSede,
  isBlueTheme,
  onToggleSede,
  onClose,
  onPopStage,
  onSelectTrailIndex,
  onJumpToNode,
  onNavigateBreadcrumb,
  onStepGuided,
}: ExpandedNodeStageProps) {
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const palette = resolveNodePalette(node);
  const isInDerivation = stageTrailNodes.length > 1;
  const previousStageNode = isInDerivation
    ? stageTrailNodes[stageTrailNodes.length - 2]
    : null;
  const originStageNode = isInDerivation ? stageTrailNodes[0] : null;

  const outline = useMemo(
    () => buildBlockOutline(node.detailBlocks),
    [node.detailBlocks],
  );
  const showSideRail = outline.length >= 3;

  const totalServices = useMemo(
    () => countServicesInBlocks(node.detailBlocks),
    [node.detailBlocks],
  );

  const hasInlineLinksToChildren = useMemo(() => {
    if (childrenNodes.length === 0) return false;
    const childIds = new Set(childrenNodes.map((c) => c.id));
    for (const block of node.detailBlocks) {
      if (block.kind === 'step' && block.links) {
        if (block.links.some((l) => childIds.has(l.targetNodeId))) return true;
      }
      if (block.kind === 'links') {
        if (block.items.some((l) => childIds.has(l.targetNodeId))) return true;
      }
    }
    return false;
  }, [node.detailBlocks, childrenNodes]);

  const sedesMap = useMemo(() => {
    const map = new Map<SedeCode, SedeInfo>();
    for (const s of sedes) map.set(s.code, s);
    return map;
  }, [sedes]);

  const scrollToBlock = (blockIndex: number) => {
    const container = scrollAreaRef.current;
    if (!container) return;
    const el = container.querySelector(`#stage-block-${blockIndex}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="expanded-stage-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#071e3a]/52 p-0 backdrop-blur-md sm:items-center sm:p-3 md:p-5"
        >
          <motion.section
            key={node.id}
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada: ${node.title}`}
            initial={{ opacity: 0, scale: 0.94, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 28 }}
            transition={{
              type: 'spring',
              stiffness: 290,
              damping: 27,
              mass: 0.85,
            }}
            onClick={(event) => event.stopPropagation()}
            className={`flex h-[95dvh] w-full max-w-[96vw] flex-col overflow-hidden rounded-t-[26px] border pb-[env(safe-area-inset-bottom)] shadow-2xl sm:h-[92vh] sm:rounded-[30px] sm:pb-0 2xl:max-w-[1440px] ${
              isBlueTheme
                ? 'border-white/30 bg-[#0b3566]'
                : 'border-white/80 bg-[#f8fafc]'
            }`}
          >
            {/* Barra superior de Pestañas de Presentación */}
            {isInDerivation && (
              <div
                className={`flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2 sm:px-6 ${
                  isBlueTheme
                    ? 'border-white/15 bg-[#08284e]'
                    : 'border-slate-200/80 bg-white'
                }`}
              >
                <div
                  role="tablist"
                  aria-label="Pestañas abiertas en la presentación"
                  className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto"
                >
                  {stageTrailNodes.map((tabNode, idx) => {
                    const isCurrent = idx === stageTrailNodes.length - 1;
                    const tabPalette = resolveNodePalette(tabNode);
                    return (
                      <div
                        key={`${tabNode.id}-${idx}`}
                        className="flex shrink-0 items-center gap-1"
                      >
                        {idx > 0 && (
                          <ChevronRight
                            className={`h-3.5 w-3.5 ${
                              isBlueTheme ? 'text-white/35' : 'text-slate-300'
                            }`}
                          />
                        )}
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          onClick={() => onSelectTrailIndex(idx)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold transition-all ${
                            isCurrent
                              ? isBlueTheme
                                ? 'bg-white text-[#0a3362] shadow-xs'
                                : 'text-white shadow-xs'
                              : isBlueTheme
                                ? 'bg-white/12 text-white hover:bg-white/22'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                          }`}
                          style={
                            isCurrent && !isBlueTheme
                              ? { backgroundColor: tabPalette.accent }
                              : undefined
                          }
                        >
                          <span className="max-w-[160px] truncate sm:max-w-[230px]">
                            {idx === 0
                              ? `Presentación: ${tabNode.title}`
                              : tabNode.title}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {previousStageNode && (
                  <button
                    type="button"
                    onClick={onPopStage}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold shadow-xs transition-colors ${
                      isBlueTheme
                        ? 'bg-white text-[#0a3362] hover:bg-blue-50'
                        : 'bg-[#0a3362] text-white hover:bg-[#0b5cab]'
                    }`}
                    title={`Volver a ${previousStageNode.title} (Backspace)`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">
                      Volver a {previousStageNode.title}
                    </span>
                    <span className="sm:hidden">Volver</span>
                  </button>
                )}
              </div>
            )}

            {/* Cabecera Hero rica con color temático propio de esta tarjeta */}
            <div
              className="relative shrink-0 overflow-hidden px-4 pt-3.5 pb-3.5 text-white sm:px-7 sm:pt-5 sm:pb-5"
              style={{
                background: `linear-gradient(135deg, ${palette.gradientFrom} 0%, ${palette.gradientTo} 100%)`,
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="4"
                className="pointer-events-none absolute -top-24 -right-12 h-80 w-80"
              >
                <circle cx="180" cy="180" r="150" />
                <circle cx="180" cy="195" r="122" />
                <circle cx="180" cy="210" r="94" />
              </svg>

              {/* Fila superior: breadcrumbs + controles */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                {isInDerivation && originStageNode ? (
                  <div className="min-w-0 flex-1 text-[11.5px] text-white/95">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 backdrop-blur-xs">
                      <RotateCcw className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        Derivado desde <strong>{originStageNode.title}</strong> · Tu ruta principal no se pierde
                      </span>
                    </span>
                  </div>
                ) : (
                  <nav
                    aria-label="Ruta actual"
                    className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto text-[11px] whitespace-nowrap text-white/85 sm:text-xs"
                  >
                    {breadcrumbs.map((crumb, idx) => (
                      <span
                        key={crumb.id}
                        className="inline-flex shrink-0 items-center gap-1"
                      >
                        {idx > 0 && (
                          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                        )}
                        <button
                          type="button"
                          onClick={() => onNavigateBreadcrumb(crumb.id)}
                          className="cursor-pointer rounded-lg px-1.5 py-0.5 transition-colors hover:bg-white/18 hover:text-white"
                        >
                          {crumb.title}
                        </button>
                      </span>
                    ))}
                  </nav>
                )}

                <div className="flex shrink-0 items-center gap-1.5">
                  {!isInDerivation && (
                    <>
                      <button
                        type="button"
                        onClick={() => onStepGuided(-1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-white/18 text-white transition-colors hover:bg-white/28"
                        title="Anterior en recorrido (←)"
                        aria-label="Anterior"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onStepGuided(1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-white/18 text-white transition-colors hover:bg-white/28"
                        title="Siguiente en recorrido (→)"
                        aria-label="Siguiente"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="ml-0.5 flex h-8 cursor-pointer items-center gap-1 rounded-xl bg-white px-2.5 text-xs font-extrabold shadow-sm transition-transform hover:scale-105 sm:ml-1 sm:gap-1.5 sm:px-3"
                    style={{ color: palette.accent }}
                    aria-label="Volver al mapa"
                    title="Cerrar y volver exactamente a tu punto en el mapa (Esc)"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Volver al mapa</span>
                  </button>
                </div>
              </div>

              {/* Hero Principal + Tarjetas KPI a la derecha en pantalla ancha */}
              <div className="relative z-10 mt-3 flex flex-col gap-3 sm:mt-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/22 shadow-inner backdrop-blur-sm sm:h-15 sm:w-15">
                    <CategoryIcon
                      icon={node.icon}
                      className="h-6 w-6 text-white sm:h-7 sm:w-7"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="rounded-full bg-white/22 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase backdrop-blur-xs sm:text-[11px]">
                        {node.badge}
                      </span>
                      <span className="font-mono-code text-[11px] text-white/85 sm:text-xs">
                        {node.code}
                      </span>
                    </div>
                    <h2 className="font-display mt-1 text-xl leading-tight font-extrabold tracking-tight sm:mt-1.5 sm:text-3xl">
                      {node.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 max-w-3xl text-xs leading-relaxed text-white/92 sm:mt-1.5 sm:line-clamp-none sm:text-sm">
                      {node.summary}
                    </p>
                  </div>
                </div>

                {/* Resumen ejecutivo en vivo (aprovecha el ancho en escritorio) */}
                <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
                  {totalServices > 0 && (
                    <div className="rounded-2xl border border-white/22 bg-white/14 px-3.5 py-2 text-center backdrop-blur-sm">
                      <span className="font-display block text-lg leading-none font-extrabold">
                        {totalServices}
                      </span>
                      <span className="mt-1 block text-[10px] font-bold tracking-wider text-white/85 uppercase">
                        Servicios / CUPS
                      </span>
                    </div>
                  )}
                  <div className="rounded-2xl border border-white/22 bg-white/14 px-3.5 py-2 text-center backdrop-blur-sm">
                    <span className="font-display block text-lg leading-none font-extrabold">
                      {node.availableSedes.length}
                    </span>
                    <span className="mt-1 block text-[10px] font-bold tracking-wider text-white/85 uppercase">
                      {node.availableSedes.length === 1 ? 'Sede' : 'Sedes'}
                    </span>
                  </div>
                  {outline.length >= 2 && (
                    <div className="rounded-2xl border border-white/22 bg-white/14 px-3.5 py-2 text-center backdrop-blur-sm">
                      <span className="font-display block text-lg leading-none font-extrabold">
                        {outline.length}
                      </span>
                      <span className="mt-1 block text-[10px] font-bold tracking-wider text-white/85 uppercase">
                        Etapas
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Barra interactiva de filtro por sede sincronizada */}
              <div className="relative z-10 mt-3 flex items-center justify-between gap-2 border-t border-white/18 pt-2.5 sm:mt-4 sm:pt-3.5">
                <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
                  <span className="mr-0.5 hidden shrink-0 items-center gap-1 text-[11px] font-semibold text-white/90 sm:inline-flex">
                    <MapPin className="h-3.5 w-3.5" />
                    Resaltar por sede:
                  </span>
                  {sedes.map((sede) => {
                    const isSelected = activeSede === sede.code;
                    return (
                      <button
                        key={sede.code}
                        type="button"
                        onClick={() => onToggleSede(sede.code)}
                        aria-pressed={isSelected}
                        className={`shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-bold transition-all sm:px-3 sm:text-xs ${
                          isSelected
                            ? 'bg-white text-slate-900 shadow-md ring-2 ring-white/60'
                            : 'bg-white/18 text-white hover:bg-white/28'
                        }`}
                      >
                        <span
                          className="mr-1.5 inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: sede.color }}
                        />
                        {sede.name}
                      </button>
                    );
                  })}
                </div>

                {node.externalPortfolioUrl && (
                  <a
                    href={node.externalPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/32 sm:px-3 sm:text-xs"
                  >
                    <span className="hidden sm:inline">Portafolio completo</span>
                    <span className="sm:hidden">Portafolio</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Cuerpo principal a pantalla ancha: Índice lateral interactivo + Lienzo de tarjetas */}
            <div
              className={`flex min-h-0 flex-1 overflow-hidden ${
                showSideRail ? 'lg:grid lg:grid-cols-[276px_minmax(0,1fr)]' : ''
              }`}
              style={{
                backgroundColor: isBlueTheme ? '#0b3566' : undefined,
                backgroundImage: isBlueTheme
                  ? undefined
                  : `linear-gradient(180deg, ${palette.accentSoft} 0%, #f8fafc 42%)`,
              }}
            >
              {/* Carril lateral izquierdo (Mapa rápido de etapas en escritorio) */}
              {showSideRail && (
                <aside
                  aria-label="Mapa de etapas"
                  className={`slim-scroll hidden flex-col gap-4 overflow-y-auto border-r p-5 lg:flex ${
                    isBlueTheme
                      ? 'border-white/12 bg-[#08294f]/80'
                      : 'border-slate-200/75 bg-white/85 backdrop-blur-sm'
                  }`}
                >
                  <div>
                    <div
                      className={`mb-3 flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider uppercase ${
                        isBlueTheme ? 'text-blue-200' : ''
                      }`}
                      style={isBlueTheme ? undefined : { color: palette.accent }}
                    >
                      <ListChecks className="h-3.5 w-3.5" />
                      Mapa del recorrido
                    </div>

                    <ol className="space-y-1.5">
                      {outline.map((item) => (
                        <li key={`${item.kind}-${item.blockIndex}`}>
                          <button
                            type="button"
                            onClick={() => scrollToBlock(item.blockIndex)}
                            className={`group flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-all ${
                              isBlueTheme
                                ? 'text-blue-50 hover:bg-white/12 hover:text-white'
                                : 'text-slate-700 hover:bg-slate-100/90 hover:text-slate-950'
                            }`}
                          >
                            {item.kind === 'emergency' ? (
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#fcebe9] text-[#b0251c]">
                                <Siren className="h-3.5 w-3.5" />
                              </span>
                            ) : item.kind === 'milestone' ? (
                              <span
                                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-white"
                                style={{ backgroundColor: palette.accent }}
                              >
                                <Flag className="h-3 w-3" />
                              </span>
                            ) : item.kind === 'decision' ? (
                              <span
                                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                                style={{
                                  backgroundColor: palette.badgeBg,
                                  color: palette.badgeText,
                                }}
                              >
                                <GitFork className="h-3.5 w-3.5" />
                              </span>
                            ) : item.kind === 'semaphore' ? (
                              <span
                                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                                style={{
                                  backgroundColor: palette.badgeBg,
                                  color: palette.badgeText,
                                }}
                              >
                                <Sparkles className="h-3.5 w-3.5" />
                              </span>
                            ) : (
                              <span
                                className="font-mono-code flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold"
                                style={{
                                  backgroundColor: palette.badgeBg,
                                  color: palette.badgeText,
                                }}
                              >
                                {item.badge ?? '•'}
                              </span>
                            )}
                            <span className="line-clamp-2 leading-tight">
                              {item.label}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Tarjeta resumen de sedes habilitadas para este bloque */}
                  <div
                    className={`mt-auto rounded-2xl border p-3.5 ${
                      isBlueTheme
                        ? 'border-white/15 bg-white/8'
                        : 'border-slate-200/80 bg-slate-50/80'
                    }`}
                  >
                    <p
                      className={`text-[10.5px] font-extrabold tracking-wider uppercase ${
                        isBlueTheme ? 'text-blue-200' : 'text-slate-500'
                      }`}
                    >
                      Sedes con servicios aquí
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {node.availableSedes.map((code) => {
                        const sede = sedesMap.get(code);
                        if (!sede) return null;
                        const active = activeSede === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            onClick={() => onToggleSede(code)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-transform hover:scale-105"
                            style={{
                              backgroundColor: active ? sede.color : sede.softBg,
                              color: active ? '#ffffff' : sede.color,
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{
                                backgroundColor: active ? '#ffffff' : sede.color,
                              }}
                            />
                            {sede.shortName}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </aside>
              )}

              {/* Área scrollable principal */}
              <div
                ref={scrollAreaRef}
                className="slim-scroll flex-1 overflow-y-auto px-3.5 py-4 sm:px-6 sm:py-6"
              >
                <StageBlockRenderer
                  blocks={node.detailBlocks}
                  sedesMap={sedesMap}
                  activeSede={activeSede}
                  palette={palette}
                  onNavigateToNode={onJumpToNode}
                />

                {childrenNodes.length > 0 && !hasInlineLinksToChildren && (
                  <div
                    className="mt-6 rounded-3xl border bg-white p-4 shadow-sm sm:p-5"
                    style={{ borderColor: palette.border }}
                  >
                    <h3
                      className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase"
                      style={{ color: palette.accent }}
                    >
                      <Layers className="h-4 w-4" />
                      Explorar sub-ramas en grande ({childrenNodes.length})
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {childrenNodes.map((child) => {
                        const childPalette = resolveNodePalette(child);
                        return (
                          <button
                            key={child.id}
                            type="button"
                            onClick={() => onJumpToNode(child.id)}
                            className="group flex cursor-pointer items-center justify-between gap-2.5 rounded-2xl border bg-white p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-md"
                            style={{ borderColor: childPalette.border }}
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
                                style={{
                                  background: `linear-gradient(135deg, ${childPalette.gradientFrom}, ${childPalette.gradientTo})`,
                                }}
                              >
                                <CategoryIcon
                                  icon={child.icon}
                                  className="h-4 w-4"
                                />
                              </span>
                              <div className="min-w-0">
                                <span className="font-display block truncate text-[13px] font-extrabold text-slate-900">
                                  {child.title}
                                </span>
                                <span className="block truncate text-[11px] text-slate-500">
                                  {child.subtitle}
                                </span>
                              </div>
                            </div>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                              style={{ color: childPalette.accent }}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Pie fijo de retorno rápido */}
            {isInDerivation && previousStageNode && (
              <div
                className={`flex shrink-0 items-center justify-between gap-2 border-t px-4 py-2.5 sm:px-7 ${
                  isBlueTheme
                    ? 'border-white/15 bg-[#08284e]'
                    : 'border-slate-200/80 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={onPopStage}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-transform hover:scale-[1.02]"
                  style={{
                    background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                  }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Regresar a {previousStageNode.title}</span>
                </button>

                {stageTrailNodes.length > 2 && originStageNode && (
                  <button
                    type="button"
                    onClick={() => onSelectTrailIndex(0)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                      isBlueTheme
                        ? 'border-white/25 bg-white/12 text-white hover:bg-white/22'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">
                      Ir al origen ({originStageNode.title})
                    </span>
                    <span className="sm:hidden">Origen</span>
                  </button>
                )}
              </div>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
