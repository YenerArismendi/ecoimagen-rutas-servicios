import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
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
  readonly kind:
    | 'step'
    | 'milestone'
    | 'decision'
    | 'semaphore'
    | 'emergency'
    | 'modules';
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
  const scrollRafRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [activeBlockIndex, setActiveBlockIndex] = useState(0);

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

  // Reiniciar scroll y estado de lectura al cambiar de tarjeta
  useEffect(() => {
    setScrollProgress(0);
    setIsHeaderHidden(false);
    setActiveBlockIndex(outline[0]?.blockIndex ?? 0);
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = 0;
    }
  }, [node.id, open, outline]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleFlowScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const container = scrollAreaRef.current;
      if (!container) return;

      const { scrollTop, scrollHeight, clientHeight } = container;
      const maxScroll = Math.max(1, scrollHeight - clientHeight);
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));
      setIsHeaderHidden(scrollTop > 88);

      // Scroll-spy para iluminar el paso actual en el menú rápido lateral
      const blockEls = container.querySelectorAll<HTMLElement>(
        '[data-stage-block-index]',
      );
      const containerRect = container.getBoundingClientRect();
      const focusLine = containerRect.top + clientHeight * 0.28;
      let currentIdx = outline[0]?.blockIndex ?? 0;

      for (const el of blockEls) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusLine) {
          const parsed = Number(el.dataset.stageBlockIndex);
          if (!Number.isNaN(parsed)) currentIdx = parsed;
        }
      }
      setActiveBlockIndex(currentIdx);
    });
  }, [outline]);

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
      setActiveBlockIndex(blockIndex);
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
            className={`flex w-full max-w-[96vw] flex-col overflow-hidden rounded-t-[26px] border bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl sm:rounded-[30px] sm:pb-0 2xl:max-w-[1440px] ${
              showSideRail
                ? 'h-[95dvh] sm:h-[92vh]'
                : 'max-h-[94dvh] sm:max-h-[90vh]'
            }`}
            style={{
              borderColor: isBlueTheme
                ? 'rgba(255, 255, 255, 0.36)'
                : 'rgba(255, 255, 255, 0.85)',
              boxShadow: `0 32px 72px -18px rgba(7, 30, 58, 0.55), 0 0 0 1px ${palette.border}`,
            }}
          >
            {/* Barra superior ultra-compacta siempre fija (pestañas / título al hacer scroll / controles) */}
            <div
              className="relative shrink-0 border-b bg-white/95 backdrop-blur-md"
              style={{ borderColor: palette.border }}
            >
              <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-5">
                {/* Izquierda: pestañas de derivación o breadcrumbs + mini-título cuando el hero se oculta */}
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  {isInDerivation && previousStageNode ? (
                    <>
                      <button
                        type="button"
                        onClick={onPopStage}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-extrabold text-white shadow-xs transition-transform hover:scale-[1.02]"
                        style={{
                          background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                        }}
                        title={`Volver a ${previousStageNode.title} (Backspace)`}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">
                          Volver a {previousStageNode.title}
                        </span>
                        <span className="sm:hidden">Volver</span>
                      </button>

                      <div
                        role="tablist"
                        aria-label="Pestañas abiertas en la presentación"
                        className="no-scrollbar hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto md:flex"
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
                                <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                              )}
                              <button
                                type="button"
                                role="tab"
                                aria-selected={isCurrent}
                                onClick={() => onSelectTrailIndex(idx)}
                                className={`inline-flex cursor-pointer items-center rounded-xl px-2.5 py-1 text-[11.5px] font-bold transition-all ${
                                  isCurrent
                                    ? 'text-white shadow-2xs'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                                }`}
                                style={
                                  isCurrent
                                    ? { backgroundColor: tabPalette.accent }
                                    : undefined
                                }
                              >
                                <span className="max-w-[190px] truncate">
                                  {idx === 0
                                    ? `Presentación: ${tabNode.title}`
                                    : tabNode.title}
                                </span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                      {/* Cuando haces scroll y el título desaparece, aparece este indicador compacto */}
                      <AnimatePresence mode="wait">
                        {isHeaderHidden ? (
                          <motion.div
                            key="compact-scrolled-title"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="flex min-w-0 items-center gap-2"
                          >
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                              style={{
                                background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                              }}
                            >
                              <CategoryIcon
                                icon={node.icon}
                                className="h-4 w-4"
                              />
                            </span>
                            <span
                              className="font-display truncate text-sm font-extrabold"
                              style={{ color: palette.accent }}
                            >
                              {node.title}
                            </span>
                          </motion.div>
                        ) : (
                          <motion.nav
                            key="compact-breadcrumbs"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            aria-label="Ruta actual"
                            className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto text-[11px] whitespace-nowrap text-slate-500 sm:text-xs"
                          >
                            {breadcrumbs.map((crumb, idx) => (
                              <span
                                key={crumb.id}
                                className="inline-flex shrink-0 items-center gap-1"
                              >
                                {idx > 0 && (
                                  <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                                )}
                                <button
                                  type="button"
                                  onClick={() => onNavigateBreadcrumb(crumb.id)}
                                  className="cursor-pointer rounded-lg px-1.5 py-0.5 font-semibold transition-colors hover:bg-slate-100 hover:text-slate-900"
                                >
                                  {crumb.title}
                                </button>
                              </span>
                            ))}
                          </motion.nav>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Derecha: filtro compacto de sedes + anterior/siguiente + volver al mapa */}
                <div className="flex shrink-0 items-center gap-1.5">
                  <div className="hidden items-center gap-1 rounded-full bg-slate-100/90 p-0.5 xl:flex">
                    {sedes.map((sede) => {
                      const isSel = activeSede === sede.code;
                      return (
                        <button
                          key={sede.code}
                          type="button"
                          onClick={() => onToggleSede(sede.code)}
                          aria-pressed={isSel}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all"
                          style={
                            isSel
                              ? { backgroundColor: sede.color, color: '#ffffff' }
                              : { color: sede.color }
                          }
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{
                              backgroundColor: isSel ? '#ffffff' : sede.color,
                            }}
                          />
                          {sede.shortName}
                        </button>
                      );
                    })}
                  </div>

                  {!isInDerivation && (
                    <>
                      <button
                        type="button"
                        onClick={() => onStepGuided(-1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
                        title="Anterior en recorrido (←)"
                        aria-label="Anterior"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onStepGuided(1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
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
                    className="flex h-8 cursor-pointer items-center gap-1 rounded-xl px-2.5 text-xs font-extrabold text-white shadow-xs transition-transform hover:scale-[1.03] sm:gap-1.5 sm:px-3"
                    style={{
                      background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                    }}
                    aria-label="Volver al mapa"
                    title="Cerrar y volver al mapa (Esc)"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Volver al mapa</span>
                  </button>
                </div>
              </div>

              {/* Barra fina de progreso de lectura vertical */}
              <div className="h-[3px] w-full bg-slate-100">
                <div
                  className="h-full origin-left transition-transform duration-150 ease-out"
                  style={{
                    transform: `scaleX(${Math.max(0.03, scrollProgress)})`,
                    background: `linear-gradient(90deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                  }}
                />
              </div>
            </div>

            {/* Cuerpo principal: Menú rápido izquierdo fijo con scroll-spy + Flujo vertical dinámico */}
            <div
              className={`flex min-h-0 flex-1 overflow-hidden ${
                showSideRail ? 'lg:grid lg:grid-cols-[276px_minmax(0,1fr)]' : ''
              }`}
              style={{
                backgroundColor: '#ffffff',
                backgroundImage: `linear-gradient(180deg, ${palette.accentSoft} 0%, #ffffff 42%, ${palette.accentSoft} 100%)`,
              }}
            >
              {/* Menú rápido lateral izquierdo (Scroll-Spy vivo) */}
              {showSideRail && (
                <aside
                  aria-label="Mapa de etapas"
                  className="slim-scroll hidden flex-col gap-4 overflow-y-auto border-r bg-white/90 p-4 backdrop-blur-sm lg:flex"
                  style={{ borderColor: palette.border }}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider uppercase"
                        style={{ color: palette.accent }}
                      >
                        <ListChecks className="h-3.5 w-3.5" />
                        Menú rápido
                      </span>
                      <span
                        className="font-mono-code rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }}
                      >
                        {Math.round(scrollProgress * 100)}%
                      </span>
                    </div>

                    <ol className="relative space-y-1">
                      {outline.map((item) => {
                        const isActive = activeBlockIndex === item.blockIndex;
                        const isPassed = item.blockIndex < activeBlockIndex;
                        return (
                          <li key={`${item.kind}-${item.blockIndex}`}>
                            <button
                              type="button"
                              onClick={() => scrollToBlock(item.blockIndex)}
                              className={`relative flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-all ${
                                isActive
                                  ? 'font-extrabold shadow-2xs'
                                  : isPassed
                                    ? 'font-semibold text-slate-500 hover:bg-slate-100/90 hover:text-slate-900'
                                    : 'font-semibold text-slate-700 hover:bg-slate-100/90 hover:text-slate-950'
                              }`}
                              style={
                                isActive
                                  ? {
                                      backgroundColor: palette.accentSoft,
                                      color: palette.accent,
                                    }
                                  : undefined
                              }
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="activeOutlineRailBar"
                                  className="absolute top-1.5 bottom-1.5 left-0 w-1 rounded-full"
                                  style={{ backgroundColor: palette.accent }}
                                />
                              )}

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
                                    backgroundColor: isActive
                                      ? palette.accent
                                      : palette.badgeBg,
                                    color: isActive
                                      ? '#ffffff'
                                      : palette.badgeText,
                                  }}
                                >
                                  <GitFork className="h-3.5 w-3.5" />
                                </span>
                              ) : item.kind === 'semaphore' ? (
                                <span
                                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                                  style={{
                                    backgroundColor: isActive
                                      ? palette.accent
                                      : palette.badgeBg,
                                    color: isActive
                                      ? '#ffffff'
                                      : palette.badgeText,
                                  }}
                                >
                                  <Sparkles className="h-3.5 w-3.5" />
                                </span>
                              ) : (
                                <span
                                  className="font-mono-code flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold transition-colors"
                                  style={{
                                    backgroundColor: isActive
                                      ? palette.accent
                                      : palette.badgeBg,
                                    color: isActive
                                      ? '#ffffff'
                                      : palette.badgeText,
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
                        );
                      })}
                    </ol>
                  </div>

                  {/* Tarjeta resumen de sedes habilitadas */}
                  <div
                    className="mt-auto rounded-2xl border p-3.5"
                    style={{
                      backgroundColor: palette.accentSoft,
                      borderColor: palette.border,
                    }}
                  >
                    <p
                      className="text-[10.5px] font-extrabold tracking-wider uppercase"
                      style={{ color: palette.accent }}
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
                              backgroundColor: active ? sede.color : '#ffffff',
                              color: active ? '#ffffff' : sede.color,
                              border: `1px solid ${sede.color}33`,
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{
                                backgroundColor: active
                                  ? '#ffffff'
                                  : sede.color,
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

              {/* Área scrollable principal: el título compacto va dentro para desaparecer suavemente al hacer scroll */}
              <div
                ref={scrollAreaRef}
                onScroll={handleFlowScroll}
                className="slim-scroll flex-1 overflow-y-auto px-3.5 pt-3.5 pb-10 sm:px-7 sm:pt-5"
              >
                {/* Encabezado Hero COMPACTO — desaparece suavemente al deslizar hacia abajo */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mb-5 overflow-hidden rounded-3xl px-4 py-3.5 text-white shadow-md sm:px-6 sm:py-4"
                  style={{
                    background: `linear-gradient(135deg, ${palette.gradientFrom} 0%, ${palette.gradientTo} 100%)`,
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 260"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="4"
                    className="pointer-events-none absolute -top-16 -right-10 h-56 w-56"
                  >
                    <circle cx="130" cy="130" r="105" />
                    <circle cx="130" cy="142" r="80" />
                  </svg>

                  <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/22 shadow-inner backdrop-blur-xs sm:h-11 sm:w-11">
                        <CategoryIcon
                          icon={node.icon}
                          className="h-5 w-5 text-white sm:h-6 sm:w-6"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-white/22 px-2 py-0.5 text-[9.5px] font-extrabold tracking-wide uppercase">
                            {node.badge}
                          </span>
                          <span className="font-mono-code text-[10.5px] text-white/85">
                            {node.code}
                          </span>
                        </div>
                        <h2 className="font-display mt-0.5 text-lg leading-tight font-extrabold tracking-tight sm:text-[22px]">
                          {node.title}
                        </h2>
                        <p className="mt-0.5 line-clamp-2 max-w-2xl text-xs leading-snug text-white/90 sm:text-[13px]">
                          {node.summary}
                        </p>
                      </div>
                    </div>

                    {/* Mini métricas compactas */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {totalServices > 0 && (
                        <span className="rounded-xl border border-white/22 bg-white/14 px-2.5 py-1 text-[11px] font-bold backdrop-blur-xs">
                          {totalServices} servicios
                        </span>
                      )}
                      {outline.length >= 2 && (
                        <span className="rounded-xl border border-white/22 bg-white/14 px-2.5 py-1 text-[11px] font-bold backdrop-blur-xs">
                          {outline.length} etapas
                        </span>
                      )}
                      {node.externalPortfolioUrl && (
                        <a
                          href={node.externalPortfolioUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl bg-white/22 px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-white/32"
                        >
                          <span>Portafolio</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Filtro de sedes en pantallas < xl */}
                  <div className="relative z-10 mt-2.5 flex items-center gap-1.5 overflow-x-auto border-t border-white/15 pt-2.5 xl:hidden">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-white/85" />
                    {sedes.map((sede) => {
                      const isSel = activeSede === sede.code;
                      return (
                        <button
                          key={sede.code}
                          type="button"
                          onClick={() => onToggleSede(sede.code)}
                          aria-pressed={isSel}
                          className={`shrink-0 cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-all ${
                            isSel
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'bg-white/18 text-white hover:bg-white/28'
                          }`}
                        >
                          {sede.name}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Flujo vertical dinámico con revelación al hacer scroll */}
                <div className="mx-auto max-w-4xl">
                  <StageBlockRenderer
                    blocks={node.detailBlocks}
                    sedesMap={sedesMap}
                    activeSede={activeSede}
                    palette={palette}
                    scrollRootRef={scrollAreaRef}
                    activeBlockIndex={activeBlockIndex}
                    onNavigateToNode={onJumpToNode}
                  />

                  {/* Pista sutil para invitar al scroll en rutas con múltiples bloques */}
                  <AnimatePresence>
                    {outline.length >= 3 && scrollProgress < 0.08 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="pointer-events-none mt-4 flex justify-center"
                      >
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border bg-white/90 px-3.5 py-1 text-[11px] font-bold shadow-xs"
                          style={{
                            borderColor: palette.border,
                            color: palette.accent,
                          }}
                        >
                          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                          <span>Desliza para revelar el flujo paso a paso</span>
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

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
            </div>

            {/* Pie fijo de retorno rápido armonizado con el color de la tarjeta */}
            {isInDerivation && previousStageNode && (
              <div
                className="flex shrink-0 items-center justify-between gap-2 border-t bg-white px-4 py-2.5 sm:px-7"
                style={{ borderColor: palette.border }}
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
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: palette.accentSoft,
                      borderColor: palette.border,
                      color: palette.accent,
                    }}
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
