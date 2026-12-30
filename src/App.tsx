import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ECOIMAGEN_FLOW_CATALOG } from './data/ecoimagen-routes.data';
import { useFlowStore } from './features/flow-engine/useFlowStore';
import { useCanvasViewport } from './features/flow-canvas/useCanvasViewport';
import { FlowCanvas } from './features/flow-canvas/FlowCanvas';
import { ExpandedNodeStage } from './features/node-stage/ExpandedNodeStage';
import { StudyOrbitShowcase } from './features/node-stage/StudyOrbitShowcase';
import { CupsDirectoryModal } from './features/cups-directory/CupsDirectoryModal';
import { PresentationHeader } from './features/presentation-hud/PresentationHeader';
import { SedeFilterStrip } from './features/presentation-hud/SedeFilterStrip';
import { PresentationDock } from './features/presentation-hud/PresentationDock';
import { QuickSearchModal } from './features/presentation-hud/QuickSearchModal';
import { useIsCompactViewport } from './shared/hooks/useIsCompactViewport';
import { useBrandTheme } from './shared/hooks/useBrandTheme';
import { BrandThemeToggle } from './shared/ui/BrandThemeToggle';

export function App() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cupsOpen, setCupsOpen] = useState(false);
  const isCompactViewport = useIsCompactViewport();
  const brandTheme = useBrandTheme();

  const flow = useFlowStore(ECOIMAGEN_FLOW_CATALOG, isCompactViewport);

  const camera = useCanvasViewport({
    containerRef,
    layout: flow.layout,
    selectedId: flow.state.selectedId,
    isIntroState: flow.isIntroState,
    isCompactViewport,
    focusRevision: flow.state.focusRevision,
    focusTarget: flow.state.focusTarget,
  });

  const { stepGuided, stepBack, popStage, closeStage, requestFit } = flow;
  const stageOpen = flow.stageOpen;
  const isInStageDerivation = flow.stageTrailNodes.length > 1;
  const isIntroState = flow.isIntroState;
  const isStudyOrbitNode =
    flow.activeStageNode.theme === 'studies' && flow.activeStageNode.level === 3;

  // Determinar el título del padre del núcleo focal actual para el botón "← Volver"
  const centerHubItem = flow.layout.nodes.find((item) => item.depthIndex === 0);
  const centerParentId = centerHubItem?.node.parentId ?? null;
  const centerParentTitle =
    (centerParentId ? flow.index.nodeById.get(centerParentId)?.title : null) ??
    'Inicio';

  // Atajos de teclado para presentación fluida
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInputFocused =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      if (event.key === 'Escape') {
        if (searchOpen) {
          setSearchOpen(false);
        } else if (cupsOpen) {
          setCupsOpen(false);
        } else if (stageOpen) {
          closeStage();
        }
        return;
      }

      if (isInputFocused || searchOpen || cupsOpen) return;

      if (event.key === 'Backspace') {
        if (stageOpen) {
          event.preventDefault();
          popStage();
        } else if (!isIntroState) {
          event.preventDefault();
          stepBack();
        }
      } else if (event.key === 'ArrowRight' && !isInStageDerivation) {
        event.preventDefault();
        stepGuided(1);
      } else if (event.key === 'ArrowLeft' && !isInStageDerivation) {
        event.preventDefault();
        stepGuided(-1);
      } else if (event.key.toLowerCase() === 'f' && !stageOpen) {
        event.preventDefault();
        requestFit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    searchOpen,
    cupsOpen,
    stageOpen,
    isInStageDerivation,
    isIntroState,
    closeStage,
    popStage,
    stepBack,
    stepGuided,
    requestFit,
  ]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative h-[100dvh] w-screen overflow-hidden">
        {/* Botón flotante de tema Claro / Azul siempre disponible en la portada inicial */}
        <AnimatePresence>
          {flow.isIntroState && (
            <motion.div
              key="intro-theme-toggle"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="fixed top-3 right-3 z-30 sm:top-4 sm:right-4"
            >
              <BrandThemeToggle
                theme={brandTheme.theme}
                onToggle={brandTheme.toggleTheme}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* En la portada inicial (solo círculo + nombre arriba), los controles aparecen suavemente tras el clic */}
        <AnimatePresence>
          {!flow.isIntroState && (
            <motion.div
              key="hud-top-chrome"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <PresentationHeader
                organizationName={ECOIMAGEN_FLOW_CATALOG.organizationName}
                organizationSubtitle={ECOIMAGEN_FLOW_CATALOG.organizationSubtitle}
                visibleCount={flow.layout.nodes.length}
                totalCount={ECOIMAGEN_FLOW_CATALOG.nodes.length}
                behavior={flow.state.behavior}
                orientation={flow.state.orientation}
                theme={brandTheme.theme}
                onToggleTheme={brandTheme.toggleTheme}
                onOpenSearch={() => setSearchOpen(true)}
                onOpenCups={() => setCupsOpen(true)}
                onOpenCurrentStage={() => flow.openNodeStage(flow.selectedNode.id)}
                onChangeBehavior={flow.setBehavior}
                onChangeOrientation={flow.setOrientation}
              />

              <SedeFilterStrip
                sedes={ECOIMAGEN_FLOW_CATALOG.sedes}
                activeSede={flow.state.activeSede}
                isBlueTheme={brandTheme.isBlueTheme}
                onToggleSede={flow.toggleSede}
                onClearSede={flow.clearSede}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <FlowCanvas
          containerRef={containerRef}
          layout={flow.layout}
          orientation={flow.state.orientation}
          viewport={camera.viewport}
          isIntroState={flow.isIntroState}
          isBlueTheme={brandTheme.isBlueTheme}
          organizationName={ECOIMAGEN_FLOW_CATALOG.organizationName}
          organizationSubtitle={ECOIMAGEN_FLOW_CATALOG.organizationSubtitle}
          parentTitle={centerParentTitle}
          sedes={ECOIMAGEN_FLOW_CATALOG.sedes}
          activeSede={flow.state.activeSede}
          isDragging={camera.isDragging}
          isAnimatingCamera={camera.isAnimatingCamera}
          onClickNode={flow.clickNode}
          onExpandStage={flow.openNodeStage}
          onStepBack={flow.stepBack}
          handlers={camera.handlers}
        />

        <ExpandedNodeStage
          open={flow.stageOpen && !isStudyOrbitNode}
          node={flow.activeStageNode}
          breadcrumbs={flow.breadcrumbs}
          stageTrailNodes={flow.stageTrailNodes}
          childrenNodes={flow.activeStageChildren}
          sedes={ECOIMAGEN_FLOW_CATALOG.sedes}
          activeSede={flow.state.activeSede}
          isBlueTheme={brandTheme.isBlueTheme}
          onToggleSede={flow.toggleSede}
          onClose={flow.closeStage}
          onPopStage={flow.popStage}
          onSelectTrailIndex={flow.selectStageTrailIndex}
          onJumpToNode={flow.jumpInStage}
          onNavigateBreadcrumb={(nodeId) => flow.revealNode(nodeId, false)}
          onStepGuided={flow.stepGuided}
        />

        <StudyOrbitShowcase
          open={flow.stageOpen && isStudyOrbitNode}
          node={flow.activeStageNode}
          breadcrumbs={flow.breadcrumbs}
          stageTrailNodes={flow.stageTrailNodes}
          sedes={ECOIMAGEN_FLOW_CATALOG.sedes}
          activeSede={flow.state.activeSede}
          isBlueTheme={brandTheme.isBlueTheme}
          isCompactViewport={isCompactViewport}
          onToggleSede={flow.toggleSede}
          onClose={flow.closeStage}
          onPopStage={flow.popStage}
          onSelectTrailIndex={flow.selectStageTrailIndex}
          onNavigateBreadcrumb={(nodeId) => flow.revealNode(nodeId, false)}
          onStepGuided={flow.stepGuided}
        />

        <AnimatePresence>
          {!flow.isIntroState && (
            <motion.div
              key="hud-bottom-chrome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <PresentationDock
                breadcrumbs={flow.breadcrumbs}
                guidedPosition={flow.guidedPosition}
                scale={camera.viewport.scale}
                isBlueTheme={brandTheme.isBlueTheme}
                emergencyBannerTitle={ECOIMAGEN_FLOW_CATALOG.emergencyBannerTitle}
                emergencyBannerDetail={ECOIMAGEN_FLOW_CATALOG.emergencyBannerDetail}
                onSelectBreadcrumb={(nodeId) => flow.revealNode(nodeId, false)}
                onStepGuided={flow.stepGuided}
                onZoomIn={() => camera.zoomBy(0.14)}
                onZoomOut={() => camera.zoomBy(-0.14)}
                onFitView={camera.fitToBounds}
                onExpandAll={flow.expandAll}
                onCollapseToRoot={flow.collapseToRoot}
                onResetPresentation={flow.resetPresentation}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <QuickSearchModal
          open={searchOpen}
          catalog={ECOIMAGEN_FLOW_CATALOG}
          isBlueTheme={brandTheme.isBlueTheme}
          onClose={() => setSearchOpen(false)}
          onSelectNode={(nodeId) =>
            flow.isIntroState
              ? flow.openNodeStage(nodeId)
              : flow.jumpInStage(nodeId)
          }
        />

        <CupsDirectoryModal
          open={cupsOpen}
          isBlueTheme={brandTheme.isBlueTheme}
          onClose={() => setCupsOpen(false)}
        />
      </main>
    </MotionConfig>
  );
}

export default App;
