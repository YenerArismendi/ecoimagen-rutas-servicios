import { memo } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Maximize2 } from 'lucide-react';
import type {
  FlowOrientation,
  PositionedFlowNode,
  SedeCode,
  SedeInfo,
} from '../../contracts/flowchart.contract';
import { resolveNodePalette } from '../../data/node-palettes.data';
import { CategoryIcon } from '../../shared/ui/CategoryIcon';

interface FlowNodeCardProps {
  readonly item: PositionedFlowNode;
  readonly orientation: FlowOrientation;
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
  readonly isBlueTheme: boolean;
  readonly onClickNode: (nodeId: string) => void;
  readonly onExpandStage: (nodeId: string) => void;
}

export const FlowNodeCard = memo(function FlowNodeCard({
  item,
  orientation,
  sedesMap,
  activeSede,
  isBlueTheme,
  onClickNode,
  onExpandStage,
}: FlowNodeCardProps) {
  const {
    node,
    x,
    y,
    width,
    height,
    originX,
    originY,
    childCount,
    isExpanded,
    isSelected,
    isOnActivePath,
  } = item;

  const palette = resolveNodePalette(node);
  const isRoot = node.level === 0;
  const isRadial = orientation === 'radial';
  const hasChildren = childCount > 0;
  const matchesSede =
    !activeSede || node.availableSedes.includes(activeSede);

  // Diseño de Viñeta Orbital compacta y llamativa en modo Radial
  if (isRadial && !isRoot) {
    const isDenseMobilePill = width <= 190;

    return (
      <motion.div
        data-flow-node="true"
        initial={{
          opacity: 0,
          scale: 0.45,
          x: originX,
          y: originY,
        }}
        animate={{
          opacity: matchesSede ? 1 : 0.32,
          scale: isSelected ? 1.04 : 1,
          x,
          y,
        }}
        exit={{
          opacity: 0,
          scale: 0.45,
          x: originX,
          y: originY,
        }}
        transition={{
          type: 'spring',
          stiffness: 250,
          damping: 24,
          mass: 0.85,
          delay: Math.min(item.siblingIndex * 0.04, 0.22),
        }}
        style={{ width, height }}
        className="absolute top-0 left-0 will-change-transform"
      >
        {isSelected && (
          <div
            aria-hidden="true"
            className="selected-node-halo pointer-events-none absolute -inset-1.5 rounded-full"
            style={{
              background: `radial-gradient(circle, ${palette.glow} 0%, transparent 72%)`,
            }}
          />
        )}

        <div
          role="button"
          tabIndex={0}
          onClick={() => onClickNode(node.id)}
          onDoubleClick={(e) => {
            e.stopPropagation();
            onExpandStage(node.id);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClickNode(node.id);
            }
          }}
          aria-expanded={hasChildren ? isExpanded : undefined}
          aria-current={isSelected ? 'step' : undefined}
          className={`group relative flex h-full w-full cursor-pointer items-center overflow-hidden rounded-full text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 ${
            isDenseMobilePill ? 'gap-2 px-2' : 'gap-3 px-2.5'
          } ${
            isBlueTheme
              ? isSelected
                ? 'glass-panel-strong focus-visible:ring-white/80'
                : 'glass-panel hover:-translate-y-0.5 hover:bg-[#0d4482]/90 focus-visible:ring-white/80'
              : isSelected
                ? 'glass-panel-strong focus-visible:ring-[#0b5cab]/70'
                : 'glass-panel hover:-translate-y-0.5 hover:bg-white focus-visible:ring-[#0b5cab]/70'
          }`}
          style={{
            borderColor: isBlueTheme
              ? isSelected
                ? '#ffffff'
                : 'rgba(255, 255, 255, 0.3)'
              : isSelected
                ? palette.accent
                : isOnActivePath
                  ? palette.border
                  : 'rgba(255, 255, 255, 0.88)',
            borderWidth: isSelected ? '2px' : '1.5px',
            boxShadow: isSelected
              ? isBlueTheme
                ? '0 20px 42px -12px rgba(2, 12, 28, 0.65), 0 0 0 1px rgba(255,255,255,0.45)'
                : `0 20px 40px -14px ${palette.glow}, 0 4px 12px -4px rgba(10, 51, 98, 0.12)`
              : undefined,
          }}
        >
          {/* Viñeta circular luminosa izquierda con ícono (conserva identidad de color de cada tarjeta) */}
          <div
            className={`flex shrink-0 items-center justify-center rounded-full text-white shadow-sm transition-transform duration-300 group-hover:scale-105 ${
              isDenseMobilePill ? 'h-9 w-9' : 'h-12 w-12'
            }`}
            style={{
              background: `linear-gradient(135deg, ${palette.gradientFrom} 0%, ${palette.gradientTo} 100%)`,
              boxShadow: isBlueTheme
                ? `0 0 0 2px rgba(255, 255, 255, 0.35), 0 8px 18px -6px ${palette.glow}`
                : undefined,
            }}
          >
            <CategoryIcon
              icon={node.icon}
              className={isDenseMobilePill ? 'h-4 w-4' : 'h-5 w-5'}
              strokeWidth={2.2}
            />
          </div>

          {/* Contenido central de la viñeta */}
          <div className="min-w-0 flex-1 py-1">
            {!isDenseMobilePill && (
              <div className="flex items-center gap-1.5">
                <span
                  className={`truncate text-[9.5px] font-extrabold tracking-wider uppercase ${
                    isBlueTheme ? 'text-sky-200' : ''
                  }`}
                  style={isBlueTheme ? undefined : { color: palette.accent }}
                >
                  {node.badge}
                </span>
                <div className="flex items-center gap-0.5">
                  {node.availableSedes.map((code) => {
                    const s = sedesMap.get(code);
                    if (!s) return null;
                    return (
                      <span
                        key={code}
                        title={`Sede ${s.name}`}
                        className="h-2 w-2 rounded-full ring-1 ring-white"
                        style={{ backgroundColor: s.color }}
                      />
                    );
                  })}
                </div>
              </div>
            )}
            <h3
              className={`font-display leading-tight font-extrabold ${
                isBlueTheme ? 'text-white' : 'text-[#0b2a4d]'
              } ${
                isDenseMobilePill
                  ? 'line-clamp-2 text-[11.5px]'
                  : 'truncate text-[13.5px]'
              }`}
            >
              {node.title}
            </h3>
            {!isDenseMobilePill && (
              <p
                className={`truncate text-[10.5px] ${
                  isBlueTheme ? 'text-blue-100/80' : 'text-slate-500'
                }`}
              >
                {node.subtitle}
              </p>
            )}
          </div>

          {/* Acción derecha: ampliar o contador desplegable */}
          {!isDenseMobilePill && (
            <div className="flex shrink-0 flex-col items-end gap-1">
              {hasChildren ? (
                <>
                  <span
                    className={`flex h-6 items-center gap-0.5 rounded-full px-2 text-[10.5px] font-extrabold transition-colors ${
                      isBlueTheme
                        ? 'bg-white text-[#0a3362] group-hover:bg-sky-200'
                        : isExpanded
                          ? 'bg-[#0a3362] text-white'
                          : 'bg-[#dfecfa] text-[#0a3362] group-hover:bg-[#0b5cab] group-hover:text-white'
                    }`}
                  >
                    <span>{childCount}</span>
                    <ChevronRight
                      className={`h-3 w-3 transition-transform duration-300 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onExpandStage(node.id);
                    }}
                    title={`Expandir ${node.title} en grande`}
                    aria-label={`Expandir ${node.title} en grande`}
                    className={`flex h-5 w-5 cursor-pointer items-center justify-center rounded-full transition-colors ${
                      isBlueTheme
                        ? 'bg-white/18 text-white hover:bg-white hover:text-[#0a3362]'
                        : 'bg-slate-100 text-slate-500 hover:bg-[#0b5cab] hover:text-white'
                    }`}
                  >
                    <Maximize2 className="h-2.5 w-2.5" />
                  </button>
                </>
              ) : (
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-all group-hover:scale-105 ${
                    isBlueTheme
                      ? 'bg-white text-[#0a3362] group-hover:bg-sky-200'
                      : 'bg-[#dfecfa] text-[#0b5cab] group-hover:bg-[#0b5cab] group-hover:text-white'
                  }`}
                  title="Clic para abrir en grande"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              )}
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  // Diseño Clásico (Horizontal / Vertical)
  return (
    <motion.div
      data-flow-node="true"
      initial={{
        opacity: 0,
        scale: 0.92,
        x: originX,
        y: originY,
      }}
      animate={{
        opacity: matchesSede ? 1 : 0.34,
        scale: isSelected ? 1.028 : 1,
        x,
        y,
      }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 28,
        mass: 0.85,
        delay: Math.min(item.siblingIndex * 0.032, 0.16),
      }}
      style={{ width, height }}
      className="absolute top-0 left-0 will-change-transform"
    >
      {isSelected && (
        <div
          aria-hidden="true"
          className="selected-node-halo pointer-events-none absolute -inset-2 rounded-[26px]"
          style={{
            background: `radial-gradient(circle, ${palette.glow} 0%, transparent 72%)`,
          }}
        />
      )}

      <div
        role="button"
        tabIndex={0}
        onClick={() => onClickNode(node.id)}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onExpandStage(node.id);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClickNode(node.id);
          }
        }}
        aria-expanded={hasChildren ? isExpanded : undefined}
        aria-current={isSelected ? 'step' : undefined}
        className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] p-4 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cab]/70 ${
          isRoot
            ? isBlueTheme
              ? 'bg-white text-[#0a3362] shadow-xl'
              : 'text-white shadow-xl'
            : isSelected
              ? 'glass-panel-strong'
              : isBlueTheme
                ? 'glass-panel hover:-translate-y-0.5 hover:bg-[#0d4482]/90'
                : 'glass-panel hover:-translate-y-0.5 hover:bg-white/95'
        }`}
        style={
          isRoot
            ? isBlueTheme
              ? {
                  boxShadow:
                    '0 24px 48px -14px rgba(2, 12, 28, 0.55), 0 0 0 2px rgba(255,255,255,0.4)',
                }
              : {
                  background: `linear-gradient(135deg, ${palette.gradientFrom} 0%, ${palette.gradientTo} 100%)`,
                  boxShadow:
                    '0 24px 48px -14px rgba(10, 51, 98, 0.44), inset 0 1px 0 rgba(255,255,255,0.28)',
                }
            : {
                borderColor: isBlueTheme
                  ? isSelected
                    ? '#ffffff'
                    : 'rgba(255, 255, 255, 0.28)'
                  : isSelected
                    ? palette.accent
                    : isOnActivePath
                      ? palette.border
                      : 'rgba(255, 255, 255, 0.85)',
                borderWidth: isSelected ? '2px' : '1px',
                boxShadow: isSelected
                  ? isBlueTheme
                    ? '0 22px 44px -14px rgba(2, 12, 28, 0.65)'
                    : `0 22px 44px -14px ${palette.glow}, 0 4px 14px -4px rgba(10, 51, 98, 0.10)`
                  : undefined,
              }
        }
      >
        {!isRoot && (
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 left-0 h-1 transition-opacity duration-300"
            style={{
              background: `linear-gradient(90deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
              opacity: isSelected || isOnActivePath ? 1 : 0.48,
            }}
          />
        )}

        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                isRoot ? 'bg-white/18 text-white backdrop-blur-sm' : ''
              }`}
              style={
                isRoot
                  ? undefined
                  : {
                      backgroundColor: palette.accentSoft,
                      color: palette.accent,
                    }
              }
            >
              <CategoryIcon
                icon={node.icon}
                className="h-[18px] w-[18px]"
                strokeWidth={2.1}
              />
            </div>

            <span
              className={`inline-flex max-w-[140px] truncate rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
                isRoot ? 'bg-white/18 text-blue-50' : ''
              }`}
              style={
                isRoot
                  ? undefined
                  : {
                      backgroundColor: palette.badgeBg,
                      color: palette.badgeText,
                    }
              }
            >
              {node.badge}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpandStage(node.id);
            }}
            title="Expandir información en grande"
            aria-label={`Expandir ${node.title} en grande`}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-bold transition-all ${
              isRoot
                ? 'bg-white/18 text-white hover:bg-white hover:text-[#0a3362]'
                : 'bg-[#dfecfa]/80 text-[#0a3362] hover:bg-[#0b5cab] hover:text-white'
            }`}
          >
            <Maximize2 className="h-3 w-3" />
            <span>Ampliar</span>
          </button>
        </div>

        <div className="my-auto pt-1">
          <h3
            className={`font-display line-clamp-1 font-extrabold tracking-tight ${
              isRoot
                ? isBlueTheme
                  ? 'text-[18px] text-[#0a3362]'
                  : 'text-[18px] text-white'
                : isBlueTheme
                  ? 'text-[14.5px] text-white'
                  : 'text-[14.5px] text-[#0b2a4d]'
            }`}
          >
            {node.title}
          </h3>
          <p
            className={`mt-0.5 line-clamp-2 text-[11.5px] leading-snug ${
              isRoot
                ? isBlueTheme
                  ? 'text-[#4c627d]'
                  : 'text-blue-100/95'
                : isBlueTheme
                  ? 'text-blue-100/80'
                  : 'text-slate-500'
            }`}
          >
            {node.subtitle}
          </p>
        </div>

        <div className="mt-1 flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1">
            {node.availableSedes.map((code) => {
              const s = sedesMap.get(code);
              if (!s) return null;
              return (
                <span
                  key={code}
                  title={`Disponible en ${s.name}`}
                  className="h-2.5 w-2.5 rounded-full ring-1 ring-white"
                  style={{ backgroundColor: s.color }}
                />
              );
            })}
            <span
              className={`ml-1 truncate text-[10.5px] font-semibold ${
                isRoot ? 'text-blue-100/90' : 'text-slate-400'
              }`}
            >
              {hasChildren
                ? isExpanded
                  ? `${childCount} desplegadas`
                  : `Desplegar ${childCount}`
                : 'Clic para abrir'}
            </span>
          </div>

          <span
            className={`flex h-6 items-center gap-0.5 rounded-full px-2 text-[11px] font-bold transition-all duration-300 ${
              isRoot
                ? 'bg-white/20 text-white group-hover:bg-white/30'
                : hasChildren
                  ? isExpanded
                    ? 'bg-[#0a3362] text-white'
                    : 'bg-slate-100 text-[#0a3362] group-hover:bg-[#0b5cab] group-hover:text-white'
                  : 'bg-[#dfecfa] text-[#0b5cab] group-hover:bg-[#0b5cab] group-hover:text-white'
            }`}
          >
            {hasChildren ? (
              <>
                <span>{childCount}</span>
                <ChevronRight
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    isExpanded ? 'rotate-90' : 'group-hover:translate-x-0.5'
                  }`}
                />
              </>
            ) : (
              <Maximize2 className="h-3 w-3" />
            )}
          </span>
        </div>
      </div>
    </motion.div>
  );
});
