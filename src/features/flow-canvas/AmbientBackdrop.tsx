import { memo } from 'react';
import type { CanvasViewportState } from '../../contracts/flowchart.contract';

interface AmbientBackdropProps {
  readonly viewport: CanvasViewportState;
}

/**
 * Capa gráfica Nivel 2 — Atmósfera clínica oficial Ecoimagen Salud
 * Suave a la visual, ligera en GPU y sincronizada con la cámara.
 */
export const AmbientBackdrop = memo(function AmbientBackdrop({
  viewport,
}: AmbientBackdropProps) {
  const gridSpacing = Math.max(18, Math.round(28 * viewport.scale));
  const offsetX = ((viewport.x % gridSpacing) + gridSpacing) % gridSpacing;
  const offsetY = ((viewport.y % gridSpacing) + gridSpacing) % gridSpacing;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 12% 16%, rgba(11, 92, 171, 0.10) 0%, transparent 44%), radial-gradient(circle at 88% 20%, rgba(0, 115, 107, 0.09) 0%, transparent 42%), radial-gradient(circle at 52% 94%, rgba(109, 59, 158, 0.07) 0%, transparent 45%), linear-gradient(180deg, #f5f9fe 0%, #ebf2fa 100%)',
        }}
      />

      <div
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(11, 92, 171, 0.18) 0%, rgba(11, 92, 171, 0) 70%)',
        }}
      />
      <div
        className="absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 115, 107, 0.14) 0%, rgba(0, 115, 107, 0) 70%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(11, 92, 171, 0.15) 1.15px, transparent 1.15px)',
          backgroundSize: `${gridSpacing}px ${gridSpacing}px`,
          backgroundPosition: `${offsetX}px ${offsetY}px`,
        }}
      />
    </div>
  );
});
