import { memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CanvasViewportState } from '../../contracts/flowchart.contract';

interface AmbientBackdropProps {
  readonly viewport: CanvasViewportState;
  readonly isIntroState: boolean;
  readonly isBlueTheme: boolean;
}

/**
 * Capa gráfica Nivel 2 — Atmósfera clínica oficial Ecoimagen Salud
 * - Modo Claro: porcelana blanca con acentos en azul del logo.
 * - Modo Azul: azul institucional del logo (#0a3362 → #0b5cab) con retícula y velos blancos.
 */
export const AmbientBackdrop = memo(function AmbientBackdrop({
  viewport,
  isIntroState,
  isBlueTheme,
}: AmbientBackdropProps) {
  const gridSpacing = Math.max(18, Math.round(28 * viewport.scale));
  const offsetX = ((viewport.x % gridSpacing) + gridSpacing) % gridSpacing;
  const offsetY = ((viewport.y % gridSpacing) + gridSpacing) % gridSpacing;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Fondo base clínico o azul institucional Ecoimagen */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: isBlueTheme
            ? 'radial-gradient(circle at 18% 18%, rgba(56, 189, 248, 0.22) 0%, transparent 45%), radial-gradient(circle at 86% 24%, rgba(0, 102, 255, 0.24) 0%, transparent 44%), radial-gradient(circle at 50% 92%, rgba(255, 255, 255, 0.08) 0%, transparent 48%), linear-gradient(155deg, #07264a 0%, #0a3362 46%, #0b5cab 100%)'
            : 'radial-gradient(circle at 12% 16%, rgba(11, 92, 171, 0.10) 0%, transparent 44%), radial-gradient(circle at 88% 20%, rgba(0, 115, 107, 0.09) 0%, transparent 42%), radial-gradient(circle at 52% 94%, rgba(109, 59, 158, 0.07) 0%, transparent 45%), linear-gradient(180deg, #f5f9fe 0%, #ebf2fa 100%)',
        }}
      />

      {/* Fachada de Ecoimagen Salud difuminada solo en la portada inicial */}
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
              className="absolute inset-0 bg-cover bg-no-repeat transition-opacity duration-500"
              style={{
                backgroundImage: 'url(./fachada-ecoimagen.jpg)',
                backgroundPosition: 'center 38%',
                filter: isBlueTheme
                  ? 'blur(3.5px) saturate(0.9)'
                  : 'blur(3.5px) saturate(0.96)',
                transform: 'scale(1.04)',
                opacity: isBlueTheme ? 0.36 : 0.58,
              }}
            />
            <div
              className="absolute inset-0 transition-all duration-500"
              style={{
                background: isBlueTheme
                  ? 'radial-gradient(circle at 50% 44%, rgba(10, 51, 98, 0.64) 0%, rgba(11, 92, 171, 0.42) 52%, rgba(7, 38, 74, 0.72) 100%)'
                  : 'radial-gradient(circle at 50% 44%, rgba(245, 249, 254, 0.58) 0%, rgba(241, 246, 252, 0.24) 52%, rgba(235, 242, 250, 0.42) 100%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orbes difuminados sutiles */}
      <div
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{
          background: isBlueTheme
            ? 'radial-gradient(circle, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 70%)'
            : 'radial-gradient(circle, rgba(11, 92, 171, 0.18) 0%, rgba(11, 92, 171, 0) 70%)',
        }}
      />
      <div
        className="absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full opacity-35 blur-3xl"
        style={{
          background: isBlueTheme
            ? 'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0) 70%)'
            : 'radial-gradient(circle, rgba(0, 115, 107, 0.14) 0%, rgba(0, 115, 107, 0) 70%)',
        }}
      />

      {/* Retícula de puntos sincronizada con la cámara */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isIntroState ? 'opacity-35' : 'opacity-65'
        }`}
        style={{
          backgroundImage: isBlueTheme
            ? 'radial-gradient(circle, rgba(255, 255, 255, 0.22) 1.15px, transparent 1.15px)'
            : 'radial-gradient(circle, rgba(11, 92, 171, 0.15) 1.15px, transparent 1.15px)',
          backgroundSize: `${gridSpacing}px ${gridSpacing}px`,
          backgroundPosition: `${offsetX}px ${offsetY}px`,
        }}
      />
    </div>
  );
});
