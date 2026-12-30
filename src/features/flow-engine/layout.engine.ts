import type {
  ExpansionBehavior,
  FlowLayoutSnapshot,
  FlowOrientation,
  PositionedFlowEdge,
  PositionedFlowNode,
} from '../../contracts/flowchart.contract';
import { getAncestorIds, type GraphIndex } from './graph.selectors';
import { computeRadialFlowLayout } from './radial.layout.engine';

interface LayoutMetrics {
  readonly nodeWidth: number;
  readonly nodeHeight: number;
  readonly rootWidth: number;
  readonly rootHeight: number;
  readonly horizontalGap: number;
  readonly verticalGap: number;
  readonly siblingGapH: number;
  readonly siblingGapV: number;
}

const LAYOUT_METRICS: LayoutMetrics = {
  nodeWidth: 296,
  nodeHeight: 132,
  rootWidth: 320,
  rootHeight: 152,
  horizontalGap: 112,
  verticalGap: 92,
  siblingGapH: 26,
  siblingGapV: 32,
};

function getNodeDimensions(level: number): { width: number; height: number } {
  if (level === 0) {
    return {
      width: LAYOUT_METRICS.rootWidth,
      height: LAYOUT_METRICS.rootHeight,
    };
  }
  return {
    width: LAYOUT_METRICS.nodeWidth,
    height: LAYOUT_METRICS.nodeHeight,
  };
}

export function computeFlowLayout(params: {
  readonly index: GraphIndex;
  readonly rootId: string;
  readonly expandedIds: ReadonlySet<string>;
  readonly selectedId: string;
  readonly orientation: FlowOrientation;
  readonly behavior: ExpansionBehavior;
  readonly isCompactViewport: boolean;
}): FlowLayoutSnapshot {
  const {
    index,
    rootId,
    expandedIds,
    selectedId,
    orientation,
    behavior,
    isCompactViewport,
  } = params;

  if (orientation === 'radial') {
    return computeRadialFlowLayout({
      index,
      rootId,
      expandedIds,
      selectedId,
      behavior,
      isCompactViewport,
    });
  }

  const rootNode = index.nodeById.get(rootId);

  if (!rootNode) {
    return {
      nodes: [],
      edges: [],
      bounds: { minX: 0, maxX: 0, minY: 0, maxY: 0, width: 0, height: 0 },
    };
  }

  const activePath = getAncestorIds(index, selectedId);
  const activePathSet = new Set(activePath);
  const spanMemo = new Map<string, number>();

  const getVisibleChildren = (id: string) => {
    if (!expandedIds.has(id)) return [];
    const all = index.childrenByParent.get(id) ?? [];

    // En modo 'focus' (Árbol limpio), si uno de los hijos ya está expandido
    // en la ruta activa, ocultamos a sus hermanos para no saturar la visual.
    if (behavior === 'focus') {
      const expandedChildInPath = all.find(
        (child) =>
          activePathSet.has(child.id) &&
          expandedIds.has(child.id) &&
          (index.childrenByParent.get(child.id)?.length ?? 0) > 0,
      );
      if (expandedChildInPath) {
        return [expandedChildInPath];
      }
    }

    return all;
  };

  // Paso 1: calcular espacio proporcional (span) del eje transversal de cada subárbol visible
  const measureSubtreeSpan = (id: string): number => {
    const cached = spanMemo.get(id);
    if (cached !== undefined) return cached;

    const node = index.nodeById.get(id);
    if (!node) return 0;

    const dims = getNodeDimensions(node.level);
    const ownSpan = orientation === 'horizontal' ? dims.height : dims.width;
    const siblingGap =
      orientation === 'horizontal'
        ? LAYOUT_METRICS.siblingGapH
        : LAYOUT_METRICS.siblingGapV;

    const visibleChildren = getVisibleChildren(id);
    if (visibleChildren.length === 0) {
      spanMemo.set(id, ownSpan);
      return ownSpan;
    }

    let childrenTotal = 0;
    for (let i = 0; i < visibleChildren.length; i += 1) {
      childrenTotal += measureSubtreeSpan(visibleChildren[i].id);
      if (i > 0) {
        childrenTotal += siblingGap;
      }
    }

    const finalSpan = Math.max(ownSpan, childrenTotal);
    spanMemo.set(id, finalSpan);
    return finalSpan;
  };

  const positionedNodes: PositionedFlowNode[] = [];
  const positionedById = new Map<string, PositionedFlowNode>();
  const positionedEdges: PositionedFlowEdge[] = [];

  // Paso 2: asignar coordenadas determinísticas centrando padres respecto a sus hijos visibles
  const placeSubtree = (
    id: string,
    depthOffset: number,
    crossStart: number,
    depthIndex: number,
    siblingIndex: number,
  ) => {
    const node = index.nodeById.get(id);
    if (!node) return;

    const dims = getNodeDimensions(node.level);
    const subtreeSpan = measureSubtreeSpan(id);
    const allChildren = index.childrenByParent.get(id) ?? [];
    const visibleChildren = getVisibleChildren(id);

    const crossCenter = crossStart + subtreeSpan / 2;
    const x =
      orientation === 'horizontal'
        ? depthOffset
        : crossCenter - dims.width / 2;
    const y =
      orientation === 'horizontal'
        ? crossCenter - dims.height / 2
        : depthOffset;

    const positioned: PositionedFlowNode = {
      node,
      x,
      y,
      width: dims.width,
      height: dims.height,
      originX: orientation === 'horizontal' ? x - 24 : x,
      originY: orientation === 'vertical' ? y - 24 : y,
      childCount: allChildren.length,
      isExpanded: expandedIds.has(id) && allChildren.length > 0,
      isSelected: id === selectedId,
      isOnActivePath: activePathSet.has(id),
      depthIndex,
      siblingIndex,
    };

    positionedNodes.push(positioned);
    positionedById.set(id, positioned);

    if (visibleChildren.length === 0) return;

    const siblingGap =
      orientation === 'horizontal'
        ? LAYOUT_METRICS.siblingGapH
        : LAYOUT_METRICS.siblingGapV;

    let childrenSpanTotal = 0;
    for (let i = 0; i < visibleChildren.length; i += 1) {
      childrenSpanTotal += measureSubtreeSpan(visibleChildren[i].id);
      if (i > 0) childrenSpanTotal += siblingGap;
    }

    let cursorCross = crossStart + (subtreeSpan - childrenSpanTotal) / 2;
    const nextDepthOffset =
      orientation === 'horizontal'
        ? depthOffset + dims.width + LAYOUT_METRICS.horizontalGap
        : depthOffset + dims.height + LAYOUT_METRICS.verticalGap;

    for (let i = 0; i < visibleChildren.length; i += 1) {
      const child = visibleChildren[i];
      const childSpan = measureSubtreeSpan(child.id);
      placeSubtree(child.id, nextDepthOffset, cursorCross, depthIndex + 1, i);

      const placedChild = positionedById.get(child.id);
      if (placedChild) {
        const sourceX =
          orientation === 'horizontal'
            ? positioned.x + positioned.width
            : positioned.x + positioned.width / 2;
        const sourceY =
          orientation === 'horizontal'
            ? positioned.y + positioned.height / 2
            : positioned.y + positioned.height;

        const targetX =
          orientation === 'horizontal'
            ? placedChild.x
            : placedChild.x + placedChild.width / 2;
        const targetY =
          orientation === 'horizontal'
            ? placedChild.y + placedChild.height / 2
            : placedChild.y;

        positionedEdges.push({
          id: `${positioned.node.id}->${placedChild.node.id}`,
          sourceId: positioned.node.id,
          targetId: placedChild.node.id,
          theme: placedChild.node.theme,
          sourceX,
          sourceY,
          targetX,
          targetY,
          isActive:
            activePathSet.has(placedChild.node.id) &&
            activePathSet.has(positioned.node.id),
        });
      }

      cursorCross += childSpan + siblingGap;
    }
  };

  const rootSpan = measureSubtreeSpan(rootId);
  placeSubtree(rootId, 0, -rootSpan / 2, 0, 0);

  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;

  for (const item of positionedNodes) {
    minX = Math.min(minX, item.x);
    maxX = Math.max(maxX, item.x + item.width);
    minY = Math.min(minY, item.y);
    maxY = Math.max(maxY, item.y + item.height);
  }

  return {
    nodes: positionedNodes,
    edges: positionedEdges,
    bounds: {
      minX,
      maxX,
      minY,
      maxY,
      width: Math.max(0, maxX - minX),
      height: Math.max(0, maxY - minY),
    },
  };
}

