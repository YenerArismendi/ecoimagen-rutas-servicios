import { memo } from 'react';
import { motion } from 'framer-motion';
import type {
  FlowOrientation,
  PositionedFlowEdge,
} from '../../contracts/flowchart.contract';
import { resolveNodePalette } from '../../data/node-palettes.data';

interface FlowEdgeLayerProps {
  readonly edges: readonly PositionedFlowEdge[];
  readonly orientation: FlowOrientation;
  readonly isBlueTheme: boolean;
}

function buildCubicPath(
  edge: PositionedFlowEdge,
  orientation: FlowOrientation,
): string {
  const { sourceX, sourceY, targetX, targetY } = edge;

  if (orientation === 'radial') {
    const dx = targetX - sourceX;
    const dy = targetY - sourceY;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    // Conexiones predominantemente verticales (sector inferior)
    if (absDy > absDx * 0.9) {
      const pullY = Math.max(44, absDy * 0.52);
      return `M ${sourceX} ${sourceY} C ${sourceX} ${sourceY + Math.sign(dy || 1) * pullY}, ${targetX} ${targetY - Math.sign(dy || 1) * pullY}, ${targetX} ${targetY}`;
    }

    // Conexiones radiales laterales (abanico orgánico suave)
    const pullX = Math.max(52, absDx * 0.52);
    const signX = dx >= 0 ? 1 : -1;
    return `M ${sourceX} ${sourceY} C ${sourceX + signX * pullX} ${sourceY}, ${targetX - signX * pullX} ${targetY}, ${targetX} ${targetY}`;
  }

  if (orientation === 'horizontal') {
    const dx = Math.max(48, Math.abs(targetX - sourceX) * 0.54);
    return `M ${sourceX} ${sourceY} C ${sourceX + dx} ${sourceY}, ${targetX - dx} ${targetY}, ${targetX} ${targetY}`;
  }

  const dy = Math.max(42, Math.abs(targetY - sourceY) * 0.54);
  return `M ${sourceX} ${sourceY} C ${sourceX} ${sourceY + dy}, ${targetX} ${targetY - dy}, ${targetX} ${targetY}`;
}

export const FlowEdgeLayer = memo(function FlowEdgeLayer({
  edges,
  orientation,
  isBlueTheme,
}: FlowEdgeLayerProps) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 overflow-visible"
      width="1"
      height="1"
    >
      <defs>
        <filter id="eco-edge-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {edges.map((edge) => {
        const palette = resolveNodePalette({
          id: edge.targetId,
          theme: edge.theme,
        });
        const pathD = buildCubicPath(edge, orientation);
        const activeStroke = isBlueTheme ? '#ffffff' : palette.edgeActive;
        const idleStroke = isBlueTheme
          ? 'rgba(255, 255, 255, 0.34)'
          : palette.edgeIdle;

        return (
          <g key={edge.id}>
            {edge.isActive && (
              <motion.path
                d={pathD}
                fill="none"
                stroke={activeStroke}
                strokeWidth={7}
                strokeLinecap="round"
                opacity={isBlueTheme ? 0.18 : 0.14}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              />
            )}

            <motion.path
              d={pathD}
              fill="none"
              stroke={edge.isActive ? activeStroke : idleStroke}
              strokeWidth={edge.isActive ? 2.6 : 1.9}
              strokeLinecap="round"
              filter={edge.isActive ? 'url(#eco-edge-glow)' : undefined}
              initial={{ pathLength: 0, opacity: 0.25 }}
              animate={{ pathLength: 1, opacity: edge.isActive ? 0.96 : 0.72 }}
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
            />

            {edge.isActive && (
              <path
                d={pathD}
                fill="none"
                stroke={isBlueTheme ? '#93c5fd' : '#ffffff'}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray="6 42"
                className="edge-flow-pulse"
                opacity={0.92}
              />
            )}

            <circle
              cx={edge.sourceX}
              cy={edge.sourceY}
              r={edge.isActive ? 4.2 : 3.2}
              fill={edge.isActive ? activeStroke : idleStroke}
            />
            <circle
              cx={edge.targetX}
              cy={edge.targetY}
              r={edge.isActive ? 4.5 : 3.4}
              fill={isBlueTheme ? '#0a3362' : '#ffffff'}
              stroke={edge.isActive ? activeStroke : idleStroke}
              strokeWidth={2.2}
            />
          </g>
        );
      })}
    </svg>
  );
});
