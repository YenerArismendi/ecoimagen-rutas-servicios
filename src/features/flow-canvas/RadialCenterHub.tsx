import { memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PositionedFlowNode } from '../../contracts/flowchart.contract';

interface RadialCenterHubProps {
  readonly item: PositionedFlowNode;
  readonly organizationName: string;
  readonly organizationSubtitle: string;
  readonly isBlueTheme: boolean;
  readonly onClickLogo: () => void;
}

/**
 * Núcleo central circular de Ecoimagen Salud:
 * - En modo Claro: título y anillos en azul del logo.
 * - En modo Azul: título, subtítulo y anillos invertidos a blanco puro.
 */
export const RadialCenterHub = memo(function RadialCenterHub({
  item,
  organizationName,
  organizationSubtitle,
  isBlueTheme,
  onClickLogo,
}: RadialCenterHubProps) {
  const { x, y, width, height, isExpanded } = item;

  return (
    <motion.div
      data-flow-node="true"
      initial={false}
      animate={{ x, y, width, height }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 26,
        mass: 0.9,
      }}
      className="absolute top-0 left-0 z-20 flex items-center justify-center"
    >
      {/* Nombre de Ecoimagen Salud en la parte superior — se esconde al hacer clic en el logo */}
      <AnimatePresence>
        {!isExpanded && (
          <motion.div
            key="ecoimagen-hero-title"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -32, scale: 0.92 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-[calc(100%+22px)] left-1/2 w-[316px] max-w-[92vw] -translate-x-1/2 text-center sm:bottom-[calc(100%+28px)] sm:w-[540px]"
          >
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase shadow-2xs backdrop-blur-md transition-colors sm:px-3.5 sm:text-[11px] ${
                isBlueTheme
                  ? 'border-white/30 bg-white/16 text-white'
                  : 'border-[#0b5cab]/20 bg-white/85 text-[#0b5cab]'
              }`}
            >
              Flujograma interactivo de atención
            </span>
            <h1
              className={`font-display mt-2.5 text-[30px] leading-[1.08] font-extrabold tracking-tight transition-colors sm:mt-3 sm:text-5xl ${
                isBlueTheme ? 'text-white' : 'text-[#0a3362]'
              }`}
              style={{
                textShadow: isBlueTheme
                  ? '0 4px 22px rgba(4, 22, 46, 0.55)'
                  : '0 2px 18px rgba(255, 255, 255, 0.92)',
              }}
            >
              {organizationName}
            </h1>
            <p
              className={`mt-1.5 text-[10.5px] leading-snug font-bold tracking-[0.1em] uppercase transition-colors sm:text-[13px] sm:tracking-[0.14em] ${
                isBlueTheme ? 'text-blue-100' : 'text-[#0057d9]'
              }`}
              style={{
                textShadow: isBlueTheme
                  ? '0 2px 14px rgba(4, 22, 46, 0.5)'
                  : '0 1px 12px rgba(255, 255, 255, 0.95)',
              }}
            >
              {organizationSubtitle}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Anillos concéntricos eco / orbitales suaves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={{
            scale: isExpanded ? 1.24 : [1.08, 1.32, 1.08],
            opacity: isExpanded ? 0.36 : [0.46, 0.16, 0.46],
          }}
          transition={
            isExpanded
              ? { duration: 0.45 }
              : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className={`absolute inset-0 rounded-full border-2 ${
            isBlueTheme ? 'border-white/55' : 'border-[#0b5cab]/35'
          }`}
        />
        <motion.div
          animate={{
            scale: isExpanded ? 1.5 : [1.22, 1.56, 1.22],
            opacity: isExpanded ? 0.22 : [0.32, 0.08, 0.32],
          }}
          transition={
            isExpanded
              ? { duration: 0.45 }
              : {
                  duration: 3.6,
                  delay: 0.85,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className={`absolute inset-0 rounded-full border ${
            isBlueTheme ? 'border-white/40' : 'border-[#0066ff]/30'
          }`}
        />
        {isExpanded && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 4.5, opacity: 0.35 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 rounded-full border border-dashed ${
              isBlueTheme ? 'border-white/30' : 'border-[#0b5cab]/25'
            }`}
          />
        )}
      </div>

      {/* Botón circular principal con el logo en el centro */}
      <motion.button
        type="button"
        onClick={onClickLogo}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-expanded={isExpanded}
        aria-label={
          isExpanded
            ? 'Contraer viñetas y volver al inicio de Ecoimagen Salud'
            : 'Desplegar flujograma de Ecoimagen Salud'
        }
        title={
          isExpanded
            ? 'Clic en el logo para recoger todo al inicio'
            : 'Haz clic en el logo para desplegar las rutas'
        }
        className={`group relative flex h-full w-full cursor-pointer items-center justify-center rounded-full border-[3px] border-white bg-white/95 p-5 backdrop-blur-xl transition-shadow duration-300 focus:outline-none focus-visible:ring-4 ${
          isBlueTheme
            ? 'shadow-[0_24px_64px_-12px_rgba(2,12,28,0.65),0_0_0_2px_rgba(255,255,255,0.45)] hover:shadow-[0_28px_72px_-10px_rgba(56,189,248,0.45),0_0_0_3px_rgba(255,255,255,0.8)] focus-visible:ring-white/50'
            : 'shadow-[0_24px_60px_-14px_rgba(10,51,98,0.34),0_0_0_1px_rgba(11,92,171,0.16)] hover:shadow-[0_28px_72px_-12px_rgba(0,102,255,0.42),0_0_0_2px_rgba(11,92,171,0.35)] focus-visible:ring-[#0b5cab]/40'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(223, 236, 250, 0.7) 0%, rgba(255, 255, 255, 0) 68%)',
          }}
        />

        <motion.img
          src="./logo-ecoimagen.png"
          alt="Logo de Ecoimagen Salud"
          draggable={false}
          animate={{
            width: Math.round(width * 0.6),
            height: Math.round(height * 0.6),
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="relative z-10 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
        />
      </motion.button>

      {/* Pista interactiva debajo del círculo cuando está en modo portada */}
      <AnimatePresence>
        {!isExpanded && (
          <motion.div
            key="ecoimagen-hero-cta"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-[calc(100%+26px)] left-1/2 w-max -translate-x-1/2 text-center"
          >
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold shadow-sm backdrop-blur-md transition-colors ${
                isBlueTheme
                  ? 'border-white/40 bg-white text-[#0a3362]'
                  : 'border-[#0b5cab]/20 bg-white/88 text-[#0a3362]'
              }`}
            >
              <span className="h-2 w-2 animate-ping rounded-full bg-[#0066ff]" />
              <span>Haz clic en el logo para iniciar</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});
