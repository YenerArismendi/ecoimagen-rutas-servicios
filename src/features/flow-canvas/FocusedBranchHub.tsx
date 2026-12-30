import { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import type { PositionedFlowNode } from '../../contracts/flowchart.contract';
import { BRANCH_THEME_PALETTES } from '../../data/ecoimagen-routes.data';
import { CategoryIcon } from '../../shared/ui/CategoryIcon';

interface FocusedBranchHubProps {
  readonly item: PositionedFlowNode;
  readonly parentTitle: string;
  readonly onStepBack: () => void;
  readonly onExpandStage: (nodeId: string) => void;
}

/**
 * Núcleo central dinámico en Modo Enfoque:
 * Cuando el usuario despliega una rama (ej. Atención médica, Rutas de atención,
 * Estudios imagenológicos), esta toma el centro limpio rodeada únicamente de sus
 * viñetas hijas, con un botón táctil superior "← Volver" para regresar un nivel.
 */
export const FocusedBranchHub = memo(function FocusedBranchHub({
  item,
  parentTitle,
  onStepBack,
  onExpandStage,
}: FocusedBranchHubProps) {
  const { node, x, y, width, height, childCount } = item;
  const palette = BRANCH_THEME_PALETTES[node.theme];

  return (
    <motion.div
      data-flow-node="true"
      initial={{ opacity: 0, scale: 0.78, x, y }}
      animate={{ opacity: 1, scale: 1, x, y }}
      exit={{ opacity: 0, scale: 0.82 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26, mass: 0.88 }}
      style={{ width, height }}
      className="absolute top-0 left-0 z-20"
    >
      {/* Botón flotante superior para volver al nivel anterior */}
      <motion.button
        type="button"
        onClick={onStepBack}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="glass-panel-strong absolute bottom-[calc(100%+14px)] left-1/2 flex w-max -translate-x-1/2 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#0a3362] transition-colors hover:bg-[#0a3362] hover:text-white"
        title={`Volver a ${parentTitle} (Backspace)`}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Volver a {parentTitle}</span>
      </motion.button>

      {/* Halo suave de enfoque alrededor del núcleo activo */}
      <div
        aria-hidden="true"
        className="selected-node-halo pointer-events-none absolute -inset-3 rounded-[34px]"
        style={{
          background: `radial-gradient(circle, ${palette.glow} 0%, transparent 72%)`,
        }}
      />

      {/* Tarjeta núcleo focal */}
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] p-4 text-white shadow-2xl"
        style={{
          background: `linear-gradient(135deg, ${palette.gradientFrom} 0%, ${palette.gradientTo} 100%)`,
          boxShadow: `0 24px 52px -14px ${palette.glow}, inset 0 1px 0 rgba(255,255,255,0.32)`,
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xs">
              <CategoryIcon icon={node.icon} className="h-5 w-5 text-white" />
            </div>
            <span className="rounded-full bg-white/18 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase">
              {node.badge}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onExpandStage(node.id)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/22 px-2.5 py-1 text-[10.5px] font-bold text-white transition-all hover:bg-white hover:text-[#0a3362]"
            title="Expandir ficha en grande"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Ampliar</span>
          </button>
        </div>

        <div className="my-auto pt-1">
          <h2 className="font-display line-clamp-2 text-[17px] leading-tight font-extrabold">
            {node.title}
          </h2>
          <p className="mt-1 line-clamp-1 text-[11px] text-white/85">
            {childCount} {childCount === 1 ? 'opción disponible' : 'opciones alrededor'}
          </p>
        </div>
      </div>
    </motion.div>
  );
});

