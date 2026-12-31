import { memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PositionedFlowNode } from '../../contracts/flowchart.contract';

const HARVY_IMAGE_URL = `${import.meta.env.BASE_URL}dr-harvy.png`;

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
  // En la portada inicial (!isExpanded) la estética siempre permanece blanca/clara
  const effectiveBlue = isBlueTheme && isExpanded;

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
      {/* Nombre de Ecoimagen Salud en la parte superior — siempre limpio sobre portada blanca */}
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
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0b5cab]/20 bg-white/88 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#0b5cab] uppercase shadow-2xs backdrop-blur-md sm:px-3.5 sm:text-[11px]">
              Flujograma interactivo de atención
            </span>
            <h1
              className="font-display mt-2.5 text-[30px] leading-[1.08] font-extrabold tracking-tight text-[#0a3362] sm:mt-3 sm:text-5xl"
              style={{
                textShadow: '0 2px 18px rgba(255, 255, 255, 0.92)',
              }}
            >
              {organizationName}
            </h1>
            <p
              className="mt-1.5 text-[10.5px] leading-snug font-bold tracking-[0.1em] text-[#0057d9] uppercase sm:text-[13px] sm:tracking-[0.14em]"
              style={{
                textShadow: '0 1px 12px rgba(255, 255, 255, 0.95)',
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
            effectiveBlue ? 'border-white/55' : 'border-[#0b5cab]/35'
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
            effectiveBlue ? 'border-white/40' : 'border-[#0066ff]/30'
          }`}
        />
        {isExpanded && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 4.5, opacity: 0.35 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 rounded-full border border-dashed ${
              effectiveBlue ? 'border-white/30' : 'border-[#0b5cab]/25'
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
          effectiveBlue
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

      {/* Dr. Harvy dando la bienvenida junto al logo en la portada inicial */}
      <AnimatePresence>
        {!isExpanded && (
          <div
            key="ecoimagen-hero-harvy-wrap"
            className="pointer-events-none absolute top-[calc(100%+76px)] left-1/2 z-20 w-max -translate-x-1/2 sm:top-1/2 sm:left-[calc(100%+36px)] sm:translate-x-0 sm:-translate-y-[36%] md:left-[calc(100%+48px)]"
          >
            <motion.button
              key="ecoimagen-hero-harvy"
              type="button"
              onClick={onClickLogo}
              initial={{ opacity: 0, x: 34, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 56, scale: 0.88 }}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Dr. Harvy te da la bienvenida. Haz clic para iniciar el flujograma"
              title="¡Bienvenido! Haz clic para desplegar las rutas de Ecoimagen Salud"
              className="group pointer-events-auto flex cursor-pointer flex-col items-center focus:outline-none"
            >
              {/* Globo de bienvenida discreto en escritorio/tablet */}
              <span className="relative mb-1.5 hidden items-center gap-1.5 rounded-full border border-[#0b5cab]/22 bg-white/94 px-3 py-1 text-[11px] font-extrabold whitespace-nowrap text-[#0a3362] shadow-sm backdrop-blur-md transition-colors group-hover:bg-[#0a3362] group-hover:text-white sm:inline-flex">
                <span>¡Bienvenido!</span>
                <span className="font-semibold opacity-75">· Dr. Harvy</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-[#0b5cab]/22 bg-white transition-colors group-hover:border-[#0a3362] group-hover:bg-[#0a3362]"
                />
              </span>

              <img
                src={HARVY_IMAGE_URL}
                alt="Dr. Harvy — Tu salud en manos expertas"
                draggable={false}
                className="h-[146px] w-auto select-none object-contain transition-transform duration-300 sm:h-[244px] md:h-[286px]"
                style={{
                  filter:
                    'drop-shadow(0 16px 26px rgba(10, 51, 98, 0.24)) drop-shadow(0 2px 6px rgba(255, 255, 255, 0.7))',
                }}
              />

              {/* Sombra suave de apoyo bajo los pies */}
              <span
                aria-hidden="true"
                className="-mt-2 h-3 w-24 rounded-full blur-md sm:w-32"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(10, 51, 98, 0.28) 0%, rgba(10, 51, 98, 0) 75%)',
                }}
              />
            </motion.button>
          </div>
        )}
      </AnimatePresence>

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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0b5cab]/20 bg-white/92 px-4 py-2 text-xs font-bold text-[#0a3362] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 animate-ping rounded-full bg-[#0066ff]" />
              <span>Haz clic en el logo para iniciar</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});
