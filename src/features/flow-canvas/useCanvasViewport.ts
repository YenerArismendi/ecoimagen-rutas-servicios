import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  CanvasViewportState,
  FlowLayoutSnapshot,
} from '../../contracts/flowchart.contract';

const MIN_SCALE = 0.36;
const MAX_SCALE = 1.55;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getPointerDistance(
  a: { x: number; y: number },
  b: { x: number; y: number },
): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function useCanvasViewport(params: {
  readonly containerRef: React.RefObject<HTMLDivElement | null>;
  readonly layout: FlowLayoutSnapshot;
  readonly selectedId: string;
  readonly isIntroState: boolean;
  readonly isCompactViewport: boolean;
  readonly focusRevision: number;
  readonly focusTarget: 'node' | 'fit';
}) {
  const {
    containerRef,
    layout,
    selectedId,
    isIntroState,
    isCompactViewport,
    focusRevision,
    focusTarget,
  } = params;

  const [viewport, setViewport] = useState<CanvasViewportState>({
    x: 120,
    y: 360,
    scale: 0.92,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimatingCamera, setIsAnimatingCamera] = useState(false);

  const viewportRef = useRef(viewport);
  viewportRef.current = viewport;

  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(
    new Map(),
  );

  const dragOriginRef = useRef<{
    clientX: number;
    clientY: number;
    startX: number;
    startY: number;
  } | null>(null);

  const pinchOriginRef = useRef<{
    distance: number;
    startScale: number;
    startX: number;
    startY: number;
    midX: number;
    midY: number;
  } | null>(null);

  const cameraTimerRef = useRef<number | null>(null);

  const animateTo = useCallback((next: CanvasViewportState) => {
    setIsAnimatingCamera(true);
    setViewport(next);

    if (cameraTimerRef.current !== null) {
      window.clearTimeout(cameraTimerRef.current);
    }
    cameraTimerRef.current = window.setTimeout(() => {
      setIsAnimatingCamera(false);
    }, 520);
  }, []);

  const fitToBounds = useCallback(() => {
    const container = containerRef.current;
    if (!container || layout.nodes.length === 0) return;

    const rect = container.getBoundingClientRect();

    if (isIntroState) {
      animateTo({
        scale: rect.width < 420 ? 0.9 : 1,
        x: rect.width / 2,
        y: rect.height / 2 + (isCompactViewport ? 22 : 28),
      });
      return;
    }

    const topSafe = isCompactViewport ? 116 : 128;
    const bottomSafe = isCompactViewport ? 104 : 112;
    const sidePad = isCompactViewport ? 20 : 48;
    const usableWidth = Math.max(280, rect.width - sidePad);
    const usableHeight = Math.max(240, rect.height - topSafe - bottomSafe);

    const padX = isCompactViewport ? 20 : 80;
    const padY = isCompactViewport ? 26 : 64;
    const contentW = Math.max(300, layout.bounds.width + padX * 2);
    const contentH = Math.max(200, layout.bounds.height + padY * 2);

    const maxFitScale = isCompactViewport ? 1.0 : 1.04;
    const targetScale = clamp(
      Math.min(usableWidth / contentW, usableHeight / contentH, maxFitScale),
      MIN_SCALE,
      maxFitScale,
    );

    const centerX = (layout.bounds.minX + layout.bounds.maxX) / 2;
    const centerY = (layout.bounds.minY + layout.bounds.maxY) / 2;

    const screenCenterX = rect.width / 2;
    const screenCenterY = topSafe + usableHeight / 2;

    animateTo({
      scale: targetScale,
      x: screenCenterX - centerX * targetScale,
      y: screenCenterY - centerY * targetScale,
    });
  }, [containerRef, layout, isIntroState, isCompactViewport, animateTo]);

  const focusNodeContext = useCallback(
    (nodeId: string) => {
      const container = containerRef.current;
      if (!container || layout.nodes.length === 0) return;

      const targetItem = layout.nodes.find((item) => item.node.id === nodeId);
      if (!targetItem) {
        fitToBounds();
        return;
      }

      const directChildren = layout.nodes.filter(
        (item) => item.node.parentId === nodeId,
      );
      const group = [targetItem, ...directChildren];

      let minX = Number.POSITIVE_INFINITY;
      let maxX = Number.NEGATIVE_INFINITY;
      let minY = Number.POSITIVE_INFINITY;
      let maxY = Number.NEGATIVE_INFINITY;

      for (const item of group) {
        minX = Math.min(minX, item.x);
        maxX = Math.max(maxX, item.x + item.width);
        minY = Math.min(minY, item.y);
        maxY = Math.max(maxY, item.y + item.height);
      }

      const rect = container.getBoundingClientRect();
      const topSafe = isCompactViewport ? 116 : 128;
      const bottomSafe = isCompactViewport ? 104 : 112;
      const usableWidth = Math.max(280, rect.width - (isCompactViewport ? 24 : 48));
      const usableHeight = Math.max(240, rect.height - topSafe - bottomSafe);

      const padX = isCompactViewport ? 28 : 96;
      const padY = isCompactViewport ? 32 : 72;
      const groupW = maxX - minX + padX * 2;
      const groupH = maxY - minY + padY * 2;

      const targetScale = clamp(
        Math.min(usableWidth / groupW, usableHeight / groupH, 1.0),
        0.5,
        1.02,
      );

      const centerX = (minX + maxX) / 2;
      const centerY = (minY + maxY) / 2;
      const screenCenterX = rect.width / 2;
      const screenCenterY = topSafe + usableHeight / 2;

      animateTo({
        scale: targetScale,
        x: screenCenterX - centerX * targetScale,
        y: screenCenterY - centerY * targetScale,
      });
    },
    [containerRef, layout, isCompactViewport, animateTo, fitToBounds],
  );

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      if (focusTarget === 'fit' || focusRevision === 0) {
        fitToBounds();
      } else {
        focusNodeContext(selectedId);
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [
    focusRevision,
    focusTarget,
    selectedId,
    isCompactViewport,
    fitToBounds,
    focusNodeContext,
  ]);

  useEffect(() => {
    let resizeTimer: number | null = null;
    const handleResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        fitToBounds();
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
    };
  }, [fitToBounds]);

  useEffect(() => {
    return () => {
      if (cameraTimerRef.current !== null) {
        window.clearTimeout(cameraTimerRef.current);
      }
    };
  }, []);

  const zoomBy = useCallback(
    (delta: number) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const pivotX = rect.width / 2;
      const pivotY = rect.height / 2;

      setIsAnimatingCamera(true);
      setViewport((prev) => {
        const nextScale = clamp(prev.scale + delta, MIN_SCALE, MAX_SCALE);
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: pivotX - (pivotX - prev.x) * ratio,
          y: pivotY - (pivotY - prev.y) * ratio,
        };
      });

      if (cameraTimerRef.current !== null) {
        window.clearTimeout(cameraTimerRef.current);
      }
      cameraTimerRef.current = window.setTimeout(() => {
        setIsAnimatingCamera(false);
      }, 240);
    },
    [containerRef],
  );

  const handleWheel = useCallback(
    (event: React.WheelEvent<HTMLDivElement>) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const cursorX = event.clientX - rect.left;
      const cursorY = event.clientY - rect.top;

      const zoomFactor = event.deltaY < 0 ? 1.08 : 0.925;
      setIsAnimatingCamera(false);

      setViewport((prev) => {
        const nextScale = clamp(prev.scale * zoomFactor, MIN_SCALE, MAX_SCALE);
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: cursorX - (cursorX - prev.x) * ratio,
          y: cursorY - (cursorY - prev.y) * ratio,
        };
      });
    },
    [containerRef],
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      if (target.closest('[data-flow-node="true"]')) return;

      event.currentTarget.setPointerCapture(event.pointerId);
      setIsAnimatingCamera(false);

      activePointersRef.current.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY,
      });

      const pointers = [...activePointersRef.current.values()];
      const currentVp = viewportRef.current;

      if (pointers.length === 2) {
        // Iniciar pinch-to-zoom táctil con 2 dedos
        const container = containerRef.current;
        const rect = container?.getBoundingClientRect();
        const midClientX = (pointers[0].x + pointers[1].x) / 2;
        const midClientY = (pointers[0].y + pointers[1].y) / 2;

        dragOriginRef.current = null;
        pinchOriginRef.current = {
          distance: Math.max(10, getPointerDistance(pointers[0], pointers[1])),
          startScale: currentVp.scale,
          startX: currentVp.x,
          startY: currentVp.y,
          midX: rect ? midClientX - rect.left : midClientX,
          midY: rect ? midClientY - rect.top : midClientY,
        };
        setIsDragging(true);
        return;
      }

      if (pointers.length === 1) {
        pinchOriginRef.current = null;
        setIsDragging(true);
        dragOriginRef.current = {
          clientX: event.clientX,
          clientY: event.clientY,
          startX: currentVp.x,
          startY: currentVp.y,
        };
      }
    },
    [containerRef],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!activePointersRef.current.has(event.pointerId)) return;

      activePointersRef.current.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY,
      });

      const pointers = [...activePointersRef.current.values()];

      if (pointers.length === 2 && pinchOriginRef.current) {
        const pinch = pinchOriginRef.current;
        const container = containerRef.current;
        const rect = container?.getBoundingClientRect();
        const newDist = Math.max(10, getPointerDistance(pointers[0], pointers[1]));
        const nextScale = clamp(
          pinch.startScale * (newDist / pinch.distance),
          MIN_SCALE,
          MAX_SCALE,
        );
        const ratio = nextScale / pinch.startScale;

        const curMidX =
          (pointers[0].x + pointers[1].x) / 2 - (rect ? rect.left : 0);
        const curMidY =
          (pointers[0].y + pointers[1].y) / 2 - (rect ? rect.top : 0);

        setViewport({
          scale: nextScale,
          x: curMidX - (pinch.midX - pinch.startX) * ratio,
          y: curMidY - (pinch.midY - pinch.startY) * ratio,
        });
        return;
      }

      const origin = dragOriginRef.current;
      if (!origin) return;

      const dx = event.clientX - origin.clientX;
      const dy = event.clientY - origin.clientY;
      setViewport((prev) => ({
        ...prev,
        x: origin.startX + dx,
        y: origin.startY + dy,
      }));
    },
    [containerRef],
  );

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      activePointersRef.current.delete(event.pointerId);
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      const remaining = [...activePointersRef.current.values()];
      if (remaining.length === 1) {
        // Volver a paneo suave con el dedo restante
        const currentVp = viewportRef.current;
        pinchOriginRef.current = null;
        dragOriginRef.current = {
          clientX: remaining[0].x,
          clientY: remaining[0].y,
          startX: currentVp.x,
          startY: currentVp.y,
        };
      } else {
        pinchOriginRef.current = null;
        dragOriginRef.current = null;
        setIsDragging(false);
      }
    },
    [],
  );

  return {
    viewport,
    isDragging,
    isAnimatingCamera,
    zoomBy,
    fitToBounds,
    handlers: {
      onWheel: handleWheel,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
    },
  };
}
