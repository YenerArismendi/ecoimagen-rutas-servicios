import { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import type {
  CanvasViewportState,
  FlowLayoutSnapshot,
  FlowOrientation,
  SedeCode,
  SedeInfo,
} from '../../contracts/flowchart.contract';
import { AmbientBackdrop } from './AmbientBackdrop';
import { FlowEdgeLayer } from './FlowEdgeLayer';
import { FlowNodeCard } from './FlowNodeCard';
import { RadialCenterHub } from './RadialCenterHub';
import { FocusedBranchHub } from './FocusedBranchHub';

interface FlowCanvasProps {
  readonly containerRef: React.RefObject<HTMLDivElement | null>;
  readonly layout: FlowLayoutSnapshot;
  readonly orientation: FlowOrientation;
  readonly viewport: CanvasViewportState;
  readonly isIntroState: boolean;
  readonly isBlueTheme: boolean;
  readonly organizationName: string;
  readonly organizationSubtitle: string;
  readonly parentTitle: string;
  readonly sedes: readonly SedeInfo[];
  readonly activeSede: SedeCode | null;
  readonly isDragging: boolean;
  readonly isAnimatingCamera: boolean;
  readonly onClickNode: (nodeId: string) => void;
  readonly onExpandStage: (nodeId: string) => void;
  readonly onStepBack: () => void;
  readonly handlers: {
    readonly onWheel: (event: React.WheelEvent<HTMLDivElement>) => void;
    readonly onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => void;
    readonly onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => void;
    readonly onPointerUp: (event: React.PointerEvent<HTMLDivElement>) => void;
    readonly onPointerCancel: (event: React.PointerEvent<HTMLDivElement>) => void;
  };
}

export function FlowCanvas({
  containerRef,
  layout,
  orientation,
  viewport,
  isIntroState,
  isBlueTheme,
  organizationName,
  organizationSubtitle,
  parentTitle,
  sedes,
  activeSede,
  isDragging,
  isAnimatingCamera,
  onClickNode,
  onExpandStage,
  onStepBack,
  handlers,
}: FlowCanvasProps) {
  const sedesMap = useMemo(() => {
    const map = new Map<SedeCode, SedeInfo>();
    for (const s of sedes) map.set(s.code, s);
    return map;
  }, [sedes]);

  const isRadial = orientation === 'radial';

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Flujograma interactivo de atención de Ecoimagen Salud SAS"
      className={`relative h-full w-full overflow-hidden select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      {...handlers}
    >
      <AmbientBackdrop
        viewport={viewport}
        isIntroState={isIntroState}
        isBlueTheme={isBlueTheme}
      />

      <div
        className="absolute top-0 left-0 origin-top-left will-change-transform"
        style={{
          transform: `translate3d(${viewport.x}px, ${viewport.y}px, 0) scale(${viewport.scale})`,
          transition: isAnimatingCamera
            ? 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'none',
        }}
      >
        <FlowEdgeLayer
          edges={layout.edges}
          orientation={orientation}
          isBlueTheme={isBlueTheme}
        />

        <AnimatePresence>
          {layout.nodes.map((item) => {
            if (isRadial && item.depthIndex === 0) {
              if (item.node.level === 0) {
                return (
                  <RadialCenterHub
                    key={item.node.id}
                    item={item}
                    organizationName={organizationName}
                    organizationSubtitle={organizationSubtitle}
                    isBlueTheme={isBlueTheme}
                    onClickLogo={() => onClickNode(item.node.id)}
                  />
                );
              }
              return (
                <FocusedBranchHub
                  key={item.node.id}
                  item={item}
                  parentTitle={parentTitle}
                  isBlueTheme={isBlueTheme}
                  onStepBack={onStepBack}
                  onExpandStage={onExpandStage}
                />
              );
            }

            return (
              <FlowNodeCard
                key={item.node.id}
                item={item}
                orientation={orientation}
                sedesMap={sedesMap}
                activeSede={activeSede}
                isBlueTheme={isBlueTheme}
                onClickNode={onClickNode}
                onExpandStage={onExpandStage}
              />
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
