import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Layers,
  MapPin,
  RotateCcw,
  X,
} from 'lucide-react';
import type {
  FlowNodeContract,
  SedeCode,
  SedeInfo,
} from '../../contracts/flowchart.contract';
import { BRANCH_THEME_PALETTES } from '../../data/ecoimagen-routes.data';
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
  const palette = BRANCH_THEME_PALETTES[node.theme];
  const isInDerivation = stageTrailNodes.length > 1;
  const previousStageNode = isInDerivation
    ? stageTrailNodes[stageTrailNodes.length - 2]
    : null;
  const originStageNode = isInDerivation ? stageTrailNodes[0] : null;

  // Evitar duplicar sub-ramas cuando los detailBlocks ya enlazan directamente a los mismos hijos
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
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0a3362]/45 p-0 backdrop-blur-md sm:items-center sm:p-5 md:p-7"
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
            className={`flex h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[26px] border pb-[env(safe-area-inset-bottom)] shadow-2xl sm:h-[90vh] sm:rounded-[28px] sm:pb-0 ${
              isBlueTheme
                ? 'border-white/30 bg-[#0b3566]'
                : 'border-white/75 bg-[#f4f8fd]'
            }`}
          >
            {/* Barra superior de Pestañas de Presentación (visible al abrir cualquier derivación) */}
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
                    const tabPalette = BRANCH_THEME_PALETTES[tabNode.theme];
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
                                : 'bg-slate-100 text-[#0a3362] hover:bg-[#dfecfa]'
                          }`}
                          style={
                            isCurrent && !isBlueTheme
                              ? { backgroundColor: tabPalette.accent }
                              : undefined
                          }
                        >
                          <span className="max-w-[155px] truncate sm:max-w-[220px]">
                            {idx === 0 ? `Presentación: ${tabNode.title}` : tabNode.title}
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

            {/* Cabecera Hero con identidad Ecoimagen */}
            <div
              className="relative shrink-0 overflow-hidden px-4 pt-3.5 pb-3.5 text-white sm:px-7 sm:pt-5 sm:pb-5"
              style={{
                background: `linear-gradient(135deg, ${palette.gradientFrom} 0%, ${palette.gradientTo} 100%)`,
              }}
            >
              {/* Anillos concéntricos sutiles estilo marca Ecoimagen */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="4"
                className="pointer-events-none absolute -top-24 -right-12 h-80 w-80"
              >
                <circle cx="180" cy="180" r="150" />
                <circle cx="180" cy="195" r="122" />
                <circle cx="180" cy="210" r="94" />
              </svg>

              {/* Fila superior: breadcrumbs o retorno + controles */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                {isInDerivation && originStageNode ? (
                  <div className="min-w-0 flex-1 text-[11.5px] text-white/90">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/18 px-3 py-1 backdrop-blur-xs">
                      <RotateCcw className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        Derivado desde <strong>{originStageNode.title}</strong> · Tu ruta principal no se pierde
                      </span>
                    </span>
                  </div>
                ) : (
                  <nav
                    aria-label="Ruta actual"
                    className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto text-[11px] whitespace-nowrap text-white/80 sm:text-xs"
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
                          className="cursor-pointer rounded-lg px-1.5 py-0.5 transition-colors hover:bg-white/15 hover:text-white"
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
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-white/15 text-white transition-colors hover:bg-white/25"
                        title="Anterior en recorrido (←)"
                        aria-label="Anterior"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onStepGuided(1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-white/15 text-white transition-colors hover:bg-white/25"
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
                    className="ml-0.5 flex h-8 cursor-pointer items-center gap-1 rounded-xl bg-white/20 px-2.5 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#0a3362] sm:ml-1 sm:gap-1.5 sm:px-3"
                    aria-label="Volver al mapa"
                    title="Cerrar y volver exactamente a tu punto en el mapa (Esc)"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Volver al mapa</span>
                  </button>
                </div>
              </div>

              {/* Título principal y resumen */}
              <div className="relative z-10 mt-3 flex items-start gap-3 sm:mt-4 sm:gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/18 shadow-inner backdrop-blur-sm sm:h-14 sm:w-14">
                  <CategoryIcon
                    icon={node.icon}
                    className="h-5 w-5 text-white sm:h-7 sm:w-7"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase backdrop-blur-xs sm:text-[11px]">
                      {node.badge}
                    </span>
                    <span className="font-mono-code text-[11px] text-white/80 sm:text-xs">
                      {node.code}
                    </span>
                  </div>
                  <h2 className="font-display mt-1 text-xl leading-tight font-extrabold tracking-tight sm:mt-1.5 sm:text-3xl">
                    {node.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 max-w-3xl text-xs leading-relaxed text-white/90 sm:mt-1.5 sm:line-clamp-none sm:text-sm">
                    {node.summary}
                  </p>
                </div>
              </div>

              {/* Barra interactiva de filtro por sede sincronizada */}
              <div className="relative z-10 mt-3 flex items-center justify-between gap-2 border-t border-white/15 pt-2.5 sm:mt-4 sm:pt-3.5">
                <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
                  <span className="mr-0.5 hidden shrink-0 items-center gap-1 text-[11px] font-semibold text-white/85 sm:inline-flex">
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
                            ? 'bg-white text-[#0a3362] shadow-md ring-2 ring-white/60'
                            : 'bg-white/16 text-white hover:bg-white/26'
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
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/18 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/30 sm:px-3 sm:text-xs"
                  >
                    <span className="hidden sm:inline">Portafolio completo</span>
                    <span className="sm:hidden">Portafolio</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Cuerpo interactivo con animaciones */}
            <div className="slim-scroll flex-1 overflow-y-auto px-3.5 py-4 sm:px-7 sm:py-6">
              <StageBlockRenderer
                blocks={node.detailBlocks}
                sedesMap={sedesMap}
                activeSede={activeSede}
                onNavigateToNode={onJumpToNode}
              />

              {/* Sub-ramas solo si no estaban ya listadas en los bloques */}
              {childrenNodes.length > 0 && !hasInlineLinksToChildren && (
                <div className="mt-6 rounded-3xl border border-[#0b5cab]/20 bg-white p-4 sm:p-5">
                  <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0a3362] uppercase">
                    <Layers className="h-4 w-4 text-[#0b5cab]" />
                    Explorar sub-ramas en grande ({childrenNodes.length})
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {childrenNodes.map((child) => {
                      const childPalette = BRANCH_THEME_PALETTES[child.theme];
                      return (
                        <button
                          key={child.id}
                          type="button"
                          onClick={() => onJumpToNode(child.id)}
                          className="group flex cursor-pointer items-center justify-between gap-2.5 rounded-2xl border border-slate-200/80 bg-[#f8fbff] p-3 text-left transition-all hover:-translate-y-0.5 hover:border-[#0b5cab] hover:bg-white hover:shadow-md"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                              style={{
                                backgroundColor: childPalette.accentSoft,
                                color: childPalette.accent,
                              }}
                            >
                              <CategoryIcon icon={child.icon} className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <span className="font-display block truncate text-[13px] font-bold text-[#0a3362]">
                                {child.title}
                              </span>
                              <span className="block truncate text-[11px] text-slate-500">
                                {child.subtitle}
                              </span>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0b5cab]" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Pie fijo de retorno rápido (ideal en móvil y presentaciones largas) */}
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
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold shadow-sm transition-colors ${
                    isBlueTheme
                      ? 'bg-white text-[#0a3362] hover:bg-blue-50'
                      : 'bg-[#0a3362] text-white hover:bg-[#0b5cab]'
                  }`}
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
                        : 'border-[#0b5cab]/25 bg-[#f1f6fc] text-[#0a3362] hover:bg-[#dfecfa]'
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
