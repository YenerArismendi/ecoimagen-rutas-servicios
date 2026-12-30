import { useCallback, useMemo, useReducer } from 'react';
import type {
  ExpansionBehavior,
  FlowCatalogContract,
  FlowOrientation,
  SedeCode,
} from '../../contracts/flowchart.contract';
import {
  buildGraphIndex,
  getAllExpandableIds,
  getAncestorIds,
  getBreadcrumbTrail,
  getDescendantIds,
  type GraphIndex,
} from './graph.selectors';
import { computeFlowLayout } from './layout.engine';

interface FlowState {
  readonly selectedId: string;
  readonly expandedIds: ReadonlySet<string>;
  readonly behavior: ExpansionBehavior;
  readonly orientation: FlowOrientation;
  readonly stageOpen: boolean;
  readonly activeSede: SedeCode | null;
  readonly focusRevision: number;
  readonly focusTarget: 'node' | 'fit';
}

type FlowAction =
  | { type: 'CLICK_NODE'; nodeId: string }
  | { type: 'OPEN_NODE_STAGE'; nodeId: string }
  | { type: 'REVEAL_NODE'; nodeId: string; openStage?: boolean }
  | { type: 'EXPAND_ALL' }
  | { type: 'COLLAPSE_TO_ROOT' }
  | { type: 'RESET_PRESENTATION' }
  | { type: 'SET_BEHAVIOR'; behavior: ExpansionBehavior }
  | { type: 'SET_ORIENTATION'; orientation: FlowOrientation }
  | { type: 'SET_STAGE_OPEN'; open: boolean }
  | { type: 'TOGGLE_SEDE'; code: SedeCode }
  | { type: 'CLEAR_SEDE' }
  | { type: 'STEP_GUIDED'; direction: 1 | -1 }
  | { type: 'STEP_BACK' }
  | { type: 'REQUEST_FIT' };

function createFlowReducer(index: GraphIndex, rootId: string) {
  return function flowReducer(state: FlowState, action: FlowAction): FlowState {
    switch (action.type) {
      case 'CLICK_NODE': {
        const { nodeId } = action;
        const target = index.nodeById.get(nodeId);
        if (!target) return state;

        const children = index.childrenByParent.get(nodeId) ?? [];
        const hasChildren = children.length > 0;
        const nextExpanded = new Set(state.expandedIds);

        for (const ancestorId of getAncestorIds(index, nodeId)) {
          if (ancestorId !== nodeId) {
            nextExpanded.add(ancestorId);
          }
        }

        // Si el nodo tiene contenido detallado principal (hoja o nodo clínico), abre en grande directamente
        if (!hasChildren || target.opensStageOnClick) {
          if (hasChildren) {
            nextExpanded.add(nodeId);
          }
          return {
            ...state,
            selectedId: nodeId,
            expandedIds: nextExpanded,
            stageOpen: true,
            focusRevision: state.focusRevision + 1,
            focusTarget: 'node',
          };
        }

        // Si es un nodo contenedor/rama, despliega suavemente sus sub-opciones
        const isCurrentlyExpanded = nextExpanded.has(nodeId);
        const isAlreadySelected = state.selectedId === nodeId;
        const isRootNode = nodeId === rootId;

        if (isCurrentlyExpanded && (isAlreadySelected || isRootNode)) {
          nextExpanded.delete(nodeId);
          for (const descId of getDescendantIds(index, nodeId)) {
            nextExpanded.delete(descId);
          }
          return {
            ...state,
            selectedId: rootId,
            expandedIds: nextExpanded,
            focusRevision: state.focusRevision + 1,
            focusTarget: 'fit',
          };
        } else {
          if (state.behavior === 'focus' && target.parentId) {
            const siblings = index.childrenByParent.get(target.parentId) ?? [];
            for (const sibling of siblings) {
              if (sibling.id !== nodeId) {
                nextExpanded.delete(sibling.id);
                for (const descId of getDescendantIds(index, sibling.id)) {
                  nextExpanded.delete(descId);
                }
              }
            }
          }
          nextExpanded.add(nodeId);
        }

        return {
          ...state,
          selectedId: nodeId,
          expandedIds: nextExpanded,
          focusRevision: state.focusRevision + 1,
          focusTarget:
            state.orientation === 'radial' && state.behavior === 'focus'
              ? 'fit'
              : isRootNode
                ? 'fit'
                : 'node',
        };
      }

      case 'OPEN_NODE_STAGE': {
        const { nodeId } = action;
        const target = index.nodeById.get(nodeId);
        if (!target) return state;

        const ancestors = getAncestorIds(index, nodeId);
        const nextExpanded =
          state.behavior === 'focus'
            ? new Set<string>()
            : new Set<string>(state.expandedIds);

        for (const ancId of ancestors) {
          if ((index.childrenByParent.get(ancId) ?? []).length > 0) {
            nextExpanded.add(ancId);
          }
        }

        return {
          ...state,
          selectedId: nodeId,
          expandedIds: nextExpanded,
          stageOpen: true,
          focusRevision: state.focusRevision + 1,
          focusTarget: 'node',
        };
      }

      case 'REVEAL_NODE': {
        const { nodeId, openStage = false } = action;
        const target = index.nodeById.get(nodeId);
        if (!target) return state;

        const ancestors = getAncestorIds(index, nodeId);
        const nextExpanded =
          state.behavior === 'focus'
            ? new Set<string>()
            : new Set<string>(state.expandedIds);

        for (const ancId of ancestors) {
          if ((index.childrenByParent.get(ancId) ?? []).length > 0) {
            nextExpanded.add(ancId);
          }
        }

        // En modo enfoque, aseguramos que el nodo objetivo quede como foco limpio
        if (state.behavior === 'focus') {
          for (const descId of getDescendantIds(index, nodeId)) {
            nextExpanded.delete(descId);
          }
        }

        return {
          ...state,
          selectedId: nodeId,
          expandedIds: nextExpanded,
          stageOpen: openStage,
          focusRevision: state.focusRevision + 1,
          focusTarget:
            state.orientation === 'radial' && state.behavior === 'focus'
              ? 'fit'
              : 'node',
        };
      }

      case 'EXPAND_ALL': {
        return {
          ...state,
          behavior: 'open',
          expandedIds: getAllExpandableIds(index),
          stageOpen: false,
          focusRevision: state.focusRevision + 1,
          focusTarget: 'fit',
        };
      }

      case 'COLLAPSE_TO_ROOT': {
        return {
          ...state,
          selectedId: rootId,
          expandedIds: new Set<string>(),
          stageOpen: false,
          focusRevision: state.focusRevision + 1,
          focusTarget: 'fit',
        };
      }

      case 'RESET_PRESENTATION': {
        return {
          ...state,
          selectedId: rootId,
          expandedIds:
            state.orientation === 'radial'
              ? new Set<string>()
              : new Set<string>([rootId]),
          stageOpen: false,
          focusRevision: state.focusRevision + 1,
          focusTarget: 'fit',
        };
      }

      case 'SET_BEHAVIOR': {
        if (action.behavior === state.behavior) return state;

        if (action.behavior === 'focus') {
          const nextExpanded = new Set<string>();
          for (const ancId of getAncestorIds(index, state.selectedId)) {
            if ((index.childrenByParent.get(ancId) ?? []).length > 0) {
              nextExpanded.add(ancId);
            }
          }
          nextExpanded.add(rootId);
          return {
            ...state,
            behavior: 'focus',
            expandedIds: nextExpanded,
            focusRevision: state.focusRevision + 1,
            focusTarget: 'node',
          };
        }

        return {
          ...state,
          behavior: 'open',
        };
      }

      case 'SET_ORIENTATION': {
        if (action.orientation === state.orientation) return state;
        return {
          ...state,
          orientation: action.orientation,
          focusRevision: state.focusRevision + 1,
          focusTarget: 'fit',
        };
      }

      case 'SET_STAGE_OPEN': {
        return {
          ...state,
          stageOpen: action.open,
        };
      }

      case 'TOGGLE_SEDE': {
        return {
          ...state,
          activeSede: state.activeSede === action.code ? null : action.code,
        };
      }

      case 'CLEAR_SEDE': {
        return {
          ...state,
          activeSede: null,
        };
      }

      case 'STEP_GUIDED': {
        const ordered = index.orderedIds;
        if (ordered.length === 0) return state;

        const currentIndex = ordered.indexOf(state.selectedId);
        const safeIndex = currentIndex === -1 ? 0 : currentIndex;
        const nextIndex =
          (safeIndex + action.direction + ordered.length) % ordered.length;
        const nextId = ordered[nextIndex];
        const nextNode = index.nodeById.get(nextId);

        const nextExpanded = new Set<string>();
        for (const ancId of getAncestorIds(index, nextId)) {
          if ((index.childrenByParent.get(ancId) ?? []).length > 0) {
            nextExpanded.add(ancId);
          }
        }
        nextExpanded.add(rootId);

        return {
          ...state,
          selectedId: nextId,
          expandedIds: nextExpanded,
          // Si ya estaba abierto el escenario grande, continuamos recorriendo en grande
          stageOpen: state.stageOpen ? Boolean(nextNode) : false,
          focusRevision: state.focusRevision + 1,
          focusTarget: 'node',
        };
      }

      case 'STEP_BACK': {
        const activePath = getAncestorIds(index, state.selectedId);
        // Buscar el núcleo actualmente desplegado más profundo en la ruta
        let currentHubId = rootId;
        for (let i = activePath.length - 1; i >= 0; i -= 1) {
          const cid = activePath[i];
          if (
            state.expandedIds.has(cid) &&
            (index.childrenByParent.get(cid)?.length ?? 0) > 0
          ) {
            currentHubId = cid;
            break;
          }
        }

        const parentId = index.parentById.get(currentHubId);
        if (!parentId) {
          // Ya estamos en el nodo raíz: recoger de vuelta a la portada inicial
          return {
            ...state,
            selectedId: rootId,
            expandedIds: new Set<string>(),
            stageOpen: false,
            focusRevision: state.focusRevision + 1,
            focusTarget: 'fit',
          };
        }

        const nextExpanded = new Set<string>();
        for (const ancId of getAncestorIds(index, parentId)) {
          if ((index.childrenByParent.get(ancId) ?? []).length > 0) {
            nextExpanded.add(ancId);
          }
        }

        return {
          ...state,
          selectedId: parentId,
          expandedIds: nextExpanded,
          stageOpen: false,
          focusRevision: state.focusRevision + 1,
          focusTarget: 'fit',
        };
      }

      case 'REQUEST_FIT': {
        return {
          ...state,
          focusRevision: state.focusRevision + 1,
          focusTarget: 'fit',
        };
      }

      default:
        return state;
    }
  };
}

export function useFlowStore(
  catalog: FlowCatalogContract,
  isCompactViewport: boolean,
) {
  const index = useMemo(() => buildGraphIndex(catalog), [catalog]);
  const reducer = useMemo(
    () => createFlowReducer(index, catalog.rootId),
    [index, catalog.rootId],
  );

  const [state, dispatch] = useReducer(reducer, {
    selectedId: catalog.rootId,
    expandedIds: new Set<string>(),
    behavior: 'focus',
    orientation: 'radial',
    stageOpen: false,
    activeSede: null,
    focusRevision: 0,
    focusTarget: 'fit',
  });

  const isIntroState =
    state.orientation === 'radial' && !state.expandedIds.has(catalog.rootId);

  const layout = useMemo(
    () =>
      computeFlowLayout({
        index,
        rootId: catalog.rootId,
        expandedIds: state.expandedIds,
        selectedId: state.selectedId,
        orientation: state.orientation,
        behavior: state.behavior,
        isCompactViewport,
      }),
    [
      index,
      catalog.rootId,
      state.expandedIds,
      state.selectedId,
      state.orientation,
      state.behavior,
      isCompactViewport,
    ],
  );

  const selectedNode = useMemo(
    () =>
      index.nodeById.get(state.selectedId) ?? index.nodeById.get(catalog.rootId)!,
    [index, state.selectedId, catalog.rootId],
  );

  const selectedChildren = useMemo(
    () => index.childrenByParent.get(selectedNode.id) ?? [],
    [index, selectedNode.id],
  );

  const breadcrumbs = useMemo(
    () => getBreadcrumbTrail(index, selectedNode.id),
    [index, selectedNode.id],
  );

  const guidedPosition = useMemo(() => {
    const idx = index.orderedIds.indexOf(selectedNode.id);
    return {
      current: idx === -1 ? 1 : idx + 1,
      total: index.orderedIds.length,
    };
  }, [index.orderedIds, selectedNode.id]);

  const clickNode = useCallback((nodeId: string) => {
    dispatch({ type: 'CLICK_NODE', nodeId });
  }, []);

  const openNodeStage = useCallback((nodeId: string) => {
    dispatch({ type: 'OPEN_NODE_STAGE', nodeId });
  }, []);

  const revealNode = useCallback((nodeId: string, openStage = false) => {
    dispatch({ type: 'REVEAL_NODE', nodeId, openStage });
  }, []);

  const expandAll = useCallback(() => dispatch({ type: 'EXPAND_ALL' }), []);
  const collapseToRoot = useCallback(
    () => dispatch({ type: 'COLLAPSE_TO_ROOT' }),
    [],
  );
  const resetPresentation = useCallback(
    () => dispatch({ type: 'RESET_PRESENTATION' }),
    [],
  );
  const setBehavior = useCallback(
    (behavior: ExpansionBehavior) => dispatch({ type: 'SET_BEHAVIOR', behavior }),
    [],
  );
  const setOrientation = useCallback(
    (orientation: FlowOrientation) =>
      dispatch({ type: 'SET_ORIENTATION', orientation }),
    [],
  );
  const setStageOpen = useCallback(
    (open: boolean) => dispatch({ type: 'SET_STAGE_OPEN', open }),
    [],
  );
  const toggleSede = useCallback(
    (code: SedeCode) => dispatch({ type: 'TOGGLE_SEDE', code }),
    [],
  );
  const clearSede = useCallback(() => dispatch({ type: 'CLEAR_SEDE' }), []);
  const stepGuided = useCallback(
    (direction: 1 | -1) => dispatch({ type: 'STEP_GUIDED', direction }),
    [],
  );
  const stepBack = useCallback(() => dispatch({ type: 'STEP_BACK' }), []);
  const requestFit = useCallback(() => dispatch({ type: 'REQUEST_FIT' }), []);

  return {
    state,
    isIntroState,
    index,
    layout,
    selectedNode,
    selectedChildren,
    breadcrumbs,
    guidedPosition,
    clickNode,
    openNodeStage,
    revealNode,
    expandAll,
    collapseToRoot,
    resetPresentation,
    setBehavior,
    setOrientation,
    setStageOpen,
    toggleSede,
    clearSede,
    stepGuided,
    stepBack,
    requestFit,
  };
}
