import type {
  ExpansionBehavior,
  FlowLayoutSnapshot,
  PositionedFlowEdge,
  PositionedFlowNode,
} from '../../contracts/flowchart.contract';
import { getAncestorIds, type GraphIndex } from './graph.selectors';

interface RadialNodeDims {
  readonly width: number;
  readonly height: number;
}

function getRadialDimensions(level: number, isRootExpanded: boolean): RadialNodeDims {
  if (level === 0) {
    const size = isRootExpanded ? 132 : 188;
    return { width: size, height: size };
  }
  if (level === 1) {
    return { width: 256, height: 84 };
  }
  if (level === 2) {
    return { width: 248, height: 78 };
  }
  return { width: 234, height: 72 };
}

/**
 * Modo FOCO ORBITAL LIMPIO (behavior === 'focus'):
 * Solo muestra el nodo focal activo en el centro (0,0) y sus opciones hijas
 * en una órbita limpia y simétrica alrededor — ocultando las demás ramas para
 * mantener una visual impecable y sin saturación.
 */
function computeFocusedOrbitalLayout(params: {
  readonly index: GraphIndex;
  readonly rootId: string;
  readonly expandedIds: ReadonlySet<string>;
  readonly selectedId: string;
  readonly isCompactViewport: boolean;
}): FlowLayoutSnapshot {
  const { index, rootId, expandedIds, selectedId, isCompactViewport } = params;
  const activePath = getAncestorIds(index, selectedId);
  const activePathSet = new Set(activePath);

  const isRootExpanded = expandedIds.has(rootId);
  const rootNode = index.nodeById.get(rootId);

  if (!rootNode) {
    return {
      nodes: [],
      edges: [],
      bounds: { minX: 0, maxX: 0, minY: 0, maxY: 0, width: 0, height: 0 },
    };
  }

  // Portada inicial: solo el círculo del logo con el nombre "ECOIMAGEN SALUD" arriba
  if (!isRootExpanded) {
    const size = isCompactViewport ? 156 : 188;
    const rootChildren = index.childrenByParent.get(rootId) ?? [];
    return {
      nodes: [
        {
          node: rootNode,
          x: -size / 2,
          y: -size / 2,
          width: size,
          height: size,
          originX: -size / 2,
          originY: -size / 2,
          childCount: rootChildren.length,
          isExpanded: false,
          isSelected: true,
          isOnActivePath: true,
          depthIndex: 0,
          siblingIndex: 0,
        },
      ],
      edges: [],
      bounds: isCompactViewport
        ? {
            minX: -170,
            maxX: 170,
            minY: -195,
            maxY: 145,
            width: 340,
            height: 340,
          }
        : {
            minX: -240,
            maxX: 240,
            minY: -220,
            maxY: 165,
            width: 480,
            height: 385,
          },
    };
  }

  // Determinar qué nodo ocupa el centro focal:
  // el ancestro más profundo en la ruta activa que esté desplegado y tenga hijos.
  let centerId = rootId;
  for (let i = activePath.length - 1; i >= 0; i -= 1) {
    const candidateId = activePath[i];
    const candidateKids = index.childrenByParent.get(candidateId) ?? [];
    if (expandedIds.has(candidateId) && candidateKids.length > 0) {
      centerId = candidateId;
      break;
    }
  }

  const centerNode = index.nodeById.get(centerId) ?? rootNode;
  const children = index.childrenByParent.get(centerNode.id) ?? [];
  const isCenterRoot = centerNode.id === rootId;

  const centerWidth = isCenterRoot
    ? isCompactViewport
      ? 104
      : 132
    : isCompactViewport
      ? 264
      : 246;
  const centerHeight = isCenterRoot
    ? isCompactViewport
      ? 104
      : 132
    : isCompactViewport
      ? 122
      : 148;

  // En móvil vertical, elevamos el núcleo focal arriba y desplegamos las viñetas
  // debajo en arco vertical legible y táctil (sin encoger la escala).
  const centerY = isCompactViewport ? -196 : 0;

  const positionedNodes: PositionedFlowNode[] = [
    {
      node: centerNode,
      x: -centerWidth / 2,
      y: centerY - centerHeight / 2,
      width: centerWidth,
      height: centerHeight,
      originX: -centerWidth / 2,
      originY: centerY - centerHeight / 2,
      childCount: children.length,
      isExpanded: true,
      isSelected: centerNode.id === selectedId,
      isOnActivePath: true,
      depthIndex: 0,
      siblingIndex: 0,
    },
  ];

  const positionedEdges: PositionedFlowEdge[] = [];
  const count = children.length;

  const pushOrbitalChild = (
    childIndex: number,
    cx: number,
    cy: number,
    width: number,
    height: number,
    side: 'left' | 'right' | 'bottom' | 'top',
  ) => {
    const child = children[childIndex];
    if (!child) return;

    const allKids = index.childrenByParent.get(child.id) ?? [];
    const x = cx - width / 2;
    const y = cy - height / 2;

    const placed: PositionedFlowNode = {
      node: child,
      x,
      y,
      width,
      height,
      originX: -width / 2,
      originY: centerY - height / 2,
      childCount: allKids.length,
      isExpanded: false,
      isSelected: child.id === selectedId,
      isOnActivePath: activePathSet.has(child.id),
      depthIndex: 1,
      siblingIndex: childIndex,
    };

    positionedNodes.push(placed);

    // Ancla precisa desde el borde del núcleo central hacia el borde interno de la viñeta
    const angle = Math.atan2(cy - centerY, cx);
    let sourceX = 0;
    let sourceY = centerY;
    if (isCenterRoot) {
      const r = centerWidth / 2;
      sourceX = Math.cos(angle) * r;
      sourceY = centerY + Math.sin(angle) * r;
    } else if (side === 'bottom') {
      sourceX = Math.max(-centerWidth * 0.3, Math.min(centerWidth * 0.3, cx * 0.35));
      sourceY = centerY + centerHeight / 2;
    } else if (side === 'top') {
      sourceX = 0;
      sourceY = centerY - centerHeight / 2;
    } else if (side === 'left') {
      sourceX = -centerWidth / 2;
      sourceY =
        centerY +
        Math.max(-centerHeight * 0.36, Math.min(centerHeight * 0.36, (cy - centerY) * 0.25));
    } else {
      sourceX = centerWidth / 2;
      sourceY =
        centerY +
        Math.max(-centerHeight * 0.36, Math.min(centerHeight * 0.36, (cy - centerY) * 0.25));
    }

    const targetX =
      side === 'left'
        ? x + width
        : side === 'right'
          ? x
          : cx;
    const targetY =
      side === 'bottom'
        ? y
        : side === 'top'
          ? y + height
          : cy;

    positionedEdges.push({
      id: `${centerNode.id}->${child.id}`,
      sourceId: centerNode.id,
      targetId: child.id,
      theme: child.theme,
      sourceX,
      sourceY,
      targetX,
      targetY,
      isActive: true,
    });
  };

  if (isCompactViewport) {
    if (count <= 6) {
      // Cascada vertical orgánica en arco sutil: ancho ~320px → máxima legibilidad en celular
      const pillW = 296;
      const pillH = 74;
      const gapY = 14;
      const firstCenterY = centerY + centerHeight / 2 + 64 + pillH / 2;

      for (let i = 0; i < count; i += 1) {
        const norm = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
        const arcOffsetX = count >= 3 ? (1 - norm * norm) * 14 : 0;
        const cy = firstCenterY + i * (pillH + gapY);
        pushOrbitalChild(i, arcOffsetX, cy, pillW, pillH, 'bottom');
      }
    } else {
      // 2 columnas compactas en móvil para 7+ elementos (ej. 14 estudios)
      const pillW = 172;
      const pillH = 66;
      const gapX = 12;
      const gapY = 12;
      const firstCenterY = centerY + centerHeight / 2 + 54 + pillH / 2;

      for (let i = 0; i < count; i += 1) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const cx = (col === 0 ? -1 : 1) * (pillW / 2 + gapX / 2);
        const cy = firstCenterY + row * (pillH + gapY);
        pushOrbitalChild(i, cx, cy, pillW, pillH, 'bottom');
      }
    }
  } else if (count === 1) {
    pushOrbitalChild(0, 0, 188, 272, 86, 'bottom');
  } else if (count === 2) {
    pushOrbitalChild(0, -308, 0, 256, 84, 'left');
    pushOrbitalChild(1, 308, 0, 256, 84, 'right');
  } else if (count === 3) {
    const coords: readonly [number, number, 'left' | 'right' | 'bottom'][] = [
      [-285, -112, 'left'],
      [285, -112, 'right'],
      [0, 198, 'bottom'],
    ];
    coords.forEach(([cx, cy, side], idx) =>
      pushOrbitalChild(idx, cx, cy, 258, 84, side),
    );
  } else if (count === 4) {
    const coords: readonly [number, number, 'left' | 'right'][] = [
      [-318, -114, 'left'],
      [318, -114, 'right'],
      [-318, 114, 'left'],
      [318, 114, 'right'],
    ];
    coords.forEach(([cx, cy, side], idx) =>
      pushOrbitalChild(idx, cx, cy, 256, 82, side),
    );
  } else if (count === 5) {
    const coords: readonly [number, number, 'left' | 'right' | 'bottom'][] = [
      [-336, -118, 'left'],
      [336, -118, 'right'],
      [-352, 74, 'left'],
      [352, 74, 'right'],
      [0, 224, 'bottom'],
    ];
    coords.forEach(([cx, cy, side], idx) =>
      pushOrbitalChild(idx, cx, cy, 246, 78, side),
    );
  } else {
    // Corona elíptica bilateral perfecta para 6+ opciones (ej. 14 estudios)
    const leftCount = Math.ceil(count / 2);
    const rightCount = count - leftCount;
    const pillW = 228;
    const pillH = 64;
    const rowStep = 78;

    const placeArcSide = (
      startIndex: number,
      sideCount: number,
      side: 'left' | 'right',
    ) => {
      const totalH = (sideCount - 1) * rowStep;
      const startY = -totalH / 2;
      const sign = side === 'left' ? -1 : 1;

      for (let i = 0; i < sideCount; i += 1) {
        const norm = sideCount === 1 ? 0 : (i / (sideCount - 1)) * 2 - 1;
        const cy = startY + i * rowStep;
        const cx = sign * (294 + (1 - norm * norm) * 86);
        pushOrbitalChild(startIndex + i, cx, cy, pillW, pillH, side);
      }
    };

    placeArcSide(0, leftCount, 'left');
    placeArcSide(leftCount, rightCount, 'right');
  }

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

  // Margen superior extra cuando hay botón "← Volver" encima del núcleo focal
  if (!isCenterRoot) {
    minY = Math.min(minY, centerY - centerHeight / 2 - 58);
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

/**
 * Motor de layout radial:
 * - En modo 'focus' (por defecto): Foco Orbital Limpio — oculta las ramas hermanas
 *   al desplegar un campo para mantener la visual totalmente limpia.
 * - En modo 'open' (Libre): permite desplegar múltiples ramas simultáneamente en órbita.
 */
export function computeRadialFlowLayout(params: {
  readonly index: GraphIndex;
  readonly rootId: string;
  readonly expandedIds: ReadonlySet<string>;
  readonly selectedId: string;
  readonly behavior: ExpansionBehavior;
  readonly isCompactViewport: boolean;
}): FlowLayoutSnapshot {
  const { index, rootId, expandedIds, selectedId, behavior, isCompactViewport } =
    params;

  if (behavior === 'focus') {
    return computeFocusedOrbitalLayout({
      index,
      rootId,
      expandedIds,
      selectedId,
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

  const activePathSet = new Set(getAncestorIds(index, selectedId));
  const isRootExpanded = expandedIds.has(rootId);
  const rootDims = getRadialDimensions(0, isRootExpanded);
  const rootChildren = index.childrenByParent.get(rootId) ?? [];

  const positionedNodes: PositionedFlowNode[] = [];
  const positionedEdges: PositionedFlowEdge[] = [];

  const rootPositioned: PositionedFlowNode = {
    node: rootNode,
    x: -rootDims.width / 2,
    y: -rootDims.height / 2,
    width: rootDims.width,
    height: rootDims.height,
    originX: -rootDims.width / 2,
    originY: -rootDims.height / 2,
    childCount: rootChildren.length,
    isExpanded: isRootExpanded && rootChildren.length > 0,
    isSelected: rootId === selectedId,
    isOnActivePath: activePathSet.has(rootId),
    depthIndex: 0,
    siblingIndex: 0,
  };

  positionedNodes.push(rootPositioned);

  if (!isRootExpanded) {
    return {
      nodes: positionedNodes,
      edges: [],
      bounds: {
        minX: -240,
        maxX: 240,
        minY: -220,
        maxY: 165,
        width: 480,
        height: 385,
      },
    };
  }

  const level1Angles = [-Math.PI * 0.82, -Math.PI * 0.18, Math.PI * 0.5];

  const getVisibleChildren = (id: string) => {
    if (!expandedIds.has(id)) return [];
    return index.childrenByParent.get(id) ?? [];
  };

  const placeChildrenFan = (
    parentItem: PositionedFlowNode,
    parentAngle: number,
    depth: number,
  ) => {
    const visibleChildren = getVisibleChildren(parentItem.node.id);
    if (visibleChildren.length === 0) return;

    const parentCenterX = parentItem.x + parentItem.width / 2;
    const parentCenterY = parentItem.y + parentItem.height / 2;

    const count = visibleChildren.length;
    const childDims = getRadialDimensions(depth, true);

    const isBottomSector =
      parentAngle > Math.PI * 0.25 && parentAngle < Math.PI * 0.75;
    const isLeftSector = Math.cos(parentAngle) < -0.25;

    if (count > 6) {
      const cols = 3;
      const gapX = 20;
      const gapY = 16;
      const rows = Math.ceil(count / cols);
      const gridW = cols * childDims.width + (cols - 1) * gapX;
      const gridH = rows * childDims.height + (rows - 1) * gapY;

      const baseDistance = isBottomSector ? 128 : 196;
      const blockCenterX = isBottomSector
        ? parentCenterX
        : parentCenterX +
          Math.cos(parentAngle) * (parentItem.width / 2 + gridW / 2 + 74);
      const blockCenterY = isBottomSector
        ? parentCenterY + parentItem.height / 2 + baseDistance + gridH / 2
        : parentCenterY + Math.sin(parentAngle) * 70;

      const startX = blockCenterX - gridW / 2;
      const startY = blockCenterY - gridH / 2;

      visibleChildren.forEach((child, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cx = startX + col * (childDims.width + gapX);
        const cy = startY + row * (childDims.height + gapY);

        const allKids = index.childrenByParent.get(child.id) ?? [];
        const placed: PositionedFlowNode = {
          node: child,
          x: cx,
          y: cy,
          width: childDims.width,
          height: childDims.height,
          originX: parentCenterX - childDims.width / 2,
          originY: parentCenterY - childDims.height / 2,
          childCount: allKids.length,
          isExpanded: expandedIds.has(child.id) && allKids.length > 0,
          isSelected: child.id === selectedId,
          isOnActivePath: activePathSet.has(child.id),
          depthIndex: depth,
          siblingIndex: idx,
        };

        positionedNodes.push(placed);

        const childCenterX = placed.x + placed.width / 2;
        const childCenterY = placed.y + placed.height / 2;

        positionedEdges.push({
          id: `${parentItem.node.id}->${placed.node.id}`,
          sourceId: parentItem.node.id,
          targetId: placed.node.id,
          theme: placed.node.theme,
          sourceX: parentCenterX,
          sourceY: isBottomSector
            ? parentItem.y + parentItem.height
            : parentCenterY,
          targetX: isBottomSector
            ? childCenterX
            : childCenterX > parentCenterX
              ? placed.x
              : placed.x + placed.width,
          targetY: isBottomSector ? placed.y : childCenterY,
          isActive:
            activePathSet.has(placed.node.id) &&
            activePathSet.has(parentItem.node.id),
        });
      });
      return;
    }

    const gapY = depth >= 3 ? 16 : 20;
    const gapX = 24;

    if (isBottomSector) {
      const totalW = count * childDims.width + (count - 1) * gapX;
      const startX = parentCenterX - totalW / 2;
      const baseY = parentItem.y + parentItem.height + 92;

      visibleChildren.forEach((child, idx) => {
        const norm = count === 1 ? 0 : (idx / (count - 1)) * 2 - 1;
        const arcDrop = (1 - norm * norm) * 20;
        const x = startX + idx * (childDims.width + gapX);
        const y = baseY + arcDrop;

        const allKids = index.childrenByParent.get(child.id) ?? [];
        const placed: PositionedFlowNode = {
          node: child,
          x,
          y,
          width: childDims.width,
          height: childDims.height,
          originX: parentCenterX - childDims.width / 2,
          originY: parentCenterY - childDims.height / 2,
          childCount: allKids.length,
          isExpanded: expandedIds.has(child.id) && allKids.length > 0,
          isSelected: child.id === selectedId,
          isOnActivePath: activePathSet.has(child.id),
          depthIndex: depth,
          siblingIndex: idx,
        };

        positionedNodes.push(placed);
        positionedEdges.push({
          id: `${parentItem.node.id}->${placed.node.id}`,
          sourceId: parentItem.node.id,
          targetId: placed.node.id,
          theme: placed.node.theme,
          sourceX: parentCenterX,
          sourceY: parentItem.y + parentItem.height,
          targetX: placed.x + placed.width / 2,
          targetY: placed.y,
          isActive:
            activePathSet.has(placed.node.id) &&
            activePathSet.has(parentItem.node.id),
        });

        placeChildrenFan(placed, Math.PI * 0.5, depth + 1);
      });
      return;
    }

    const dir = isLeftSector ? -1 : 1;
    const totalH = count * childDims.height + (count - 1) * gapY;
    const startY = parentCenterY - totalH / 2;
    const horizontalReach = depth === 2 ? 104 : 92;

    visibleChildren.forEach((child, idx) => {
      const norm = count === 1 ? 0 : (idx / (count - 1)) * 2 - 1;
      const curvePush = (1 - norm * norm) * 24;
      const x =
        dir === 1
          ? parentItem.x + parentItem.width + horizontalReach + curvePush
          : parentItem.x - horizontalReach - childDims.width - curvePush;
      const y = startY + idx * (childDims.height + gapY);

      const allKids = index.childrenByParent.get(child.id) ?? [];
      const placed: PositionedFlowNode = {
        node: child,
        x,
        y,
        width: childDims.width,
        height: childDims.height,
        originX: parentCenterX - childDims.width / 2,
        originY: parentCenterY - childDims.height / 2,
        childCount: allKids.length,
        isExpanded: expandedIds.has(child.id) && allKids.length > 0,
        isSelected: child.id === selectedId,
        isOnActivePath: activePathSet.has(child.id),
        depthIndex: depth,
        siblingIndex: idx,
      };

      positionedNodes.push(placed);
      positionedEdges.push({
        id: `${parentItem.node.id}->${placed.node.id}`,
        sourceId: parentItem.node.id,
        targetId: placed.node.id,
        theme: placed.node.theme,
        sourceX: dir === 1 ? parentItem.x + parentItem.width : parentItem.x,
        sourceY: parentCenterY,
        targetX: dir === 1 ? placed.x : placed.x + placed.width,
        targetY: placed.y + placed.height / 2,
        isActive:
          activePathSet.has(placed.node.id) &&
          activePathSet.has(parentItem.node.id),
      });

      const nextAngle = dir === 1 ? 0 : Math.PI;
      placeChildrenFan(placed, nextAngle, depth + 1);
    });
  };

  const ring1RadiusX = 290;
  const ring1RadiusY = 192;

  rootChildren.forEach((child, idx) => {
    const angle =
      level1Angles[idx] ??
      -Math.PI / 2 + (idx * 2 * Math.PI) / Math.max(1, rootChildren.length);
    const dims = getRadialDimensions(1, true);
    const cx = Math.cos(angle) * ring1RadiusX;
    const cy = Math.sin(angle) * ring1RadiusY;

    const allKids = index.childrenByParent.get(child.id) ?? [];
    const placed: PositionedFlowNode = {
      node: child,
      x: cx - dims.width / 2,
      y: cy - dims.height / 2,
      width: dims.width,
      height: dims.height,
      originX: -dims.width / 2,
      originY: -dims.height / 2,
      childCount: allKids.length,
      isExpanded: expandedIds.has(child.id) && allKids.length > 0,
      isSelected: child.id === selectedId,
      isOnActivePath: activePathSet.has(child.id),
      depthIndex: 1,
      siblingIndex: idx,
    };

    positionedNodes.push(placed);

    const rootRadius = rootDims.width / 2;
    const anchorSourceX = Math.cos(angle) * rootRadius;
    const anchorSourceY = Math.sin(angle) * rootRadius;

    const isBottom = angle > Math.PI * 0.25 && angle < Math.PI * 0.75;
    const isLeft = Math.cos(angle) < -0.25;

    const anchorTargetX = isBottom
      ? placed.x + placed.width / 2
      : isLeft
        ? placed.x + placed.width
        : placed.x;
    const anchorTargetY = isBottom
      ? placed.y
      : placed.y + placed.height / 2;

    positionedEdges.push({
      id: `${rootId}->${placed.node.id}`,
      sourceId: rootId,
      targetId: placed.node.id,
      theme: placed.node.theme,
      sourceX: anchorSourceX,
      sourceY: anchorSourceY,
      targetX: anchorTargetX,
      targetY: anchorTargetY,
      isActive: activePathSet.has(placed.node.id),
    });

    placeChildrenFan(placed, angle, 2);
  });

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
