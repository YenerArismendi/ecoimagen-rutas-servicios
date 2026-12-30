import { memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CanvasViewportState } from '../../contracts/flowchart.contract';

interface AmbientBackdropProps {
  readonly viewport: CanvasViewportState;
  readonly isIntroState: boolean;
}

/**
 * Capa gráfica Nivel 2 — Atmósfera clínica oficial Ecoimagen Salud
 * - En la portada inicial (isIntroState): muestra la fachada real de Ecoimagen Salud
 *   suavemente difuminada y velada para dar presencia sin competir con el logo ni el título.
 * - Al iniciar el flujograma: la fachada se desvanece suavemente dejando el lienzo limpio.
 */
export const AmbientBackdrop = memo(function AmbientBackdrop({
  viewport,
  isIntroState,
}: AmbientBackdropProps) {
  const gridSpacing = Math.max(18, Math.round(28 * viewport.scale));
  const offsetX = ((viewport.x % gridSpacing) + gridSpacing) % gridSpacing;
  const offsetY = ((viewport.y % gridSpacing) + gridSpacing) % gridSpacing;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Fondo base clínico */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 12% 16%, rgba(11, 92, 171, 0.10) 0%, transparent 44%), radial-gradient(circle at 88% 20%, rgba(0, 115, 107, 0.09) 0%, transparent 42%), radial-gradient(circle at 52% 94%, rgba(109, 59, 158, 0.07) 0%, transparent 45%), linear-gradient(180deg, #f5f9fe 0%, #ebf2fa 100%)',
        }}
      />

      {/* Fachada de Ecoimagen Salud difuminada y sutil solo en la pantalla inicial */}
      <AnimatePresence>
        {isIntroState && (
          <motion.div
            key="intro-facade-backdrop"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-cover bg-no-repeat"
              style={{
                backgroundImage: 'url(./fachada-ecoimagen.jpg)',
                backgroundPosition: 'center 38%',
                filter: 'blur(3.5px) saturate(0.96)',
                transform: 'scale(1.04)',
                opacity: 0.58,
              }}
            />
            {/* Velo radial ligero: deja ver claramente la fachada manteniendo legibilidad al centro */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 44%, rgba(245, 249, 254, 0.58) 0%, rgba(241, 246, 252, 0.24) 52%, rgba(235, 242, 250, 0.42) 100%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orbes difuminados sutiles */}
      <div
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(11, 92, 171, 0.18) 0%, rgba(11, 92, 171, 0) 70%)',
        }}
      />
      <div
        className="absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 115, 107, 0.14) 0%, rgba(0, 115, 107, 0) 70%)',
        }}
      />

      {/* Retícula de puntos sincronizada con la cámara */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isIntroState ? 'opacity-35' : 'opacity-65'
        }`}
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
