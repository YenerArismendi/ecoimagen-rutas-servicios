import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronRight,
  Compass,
  Maximize2,
  MessageCircle,
  Minimize2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { FlowNodeContract } from '../../contracts/flowchart.contract';

interface DrHarvyHostProps {
  readonly isIntroState: boolean;
  readonly isHidden: boolean;
  readonly isBlueTheme: boolean;
  readonly selectedNode: FlowNodeContract;
  readonly onStartPresentation: () => void;
  readonly onOpenSearch: () => void;
  readonly onOpenCups: () => void;
  readonly onOpenCurrentStage: () => void;
}

const HARVY_IMAGE_URL = `${import.meta.env.BASE_URL}dr-harvy.png`;

export function DrHarvyHost({
  isIntroState,
  isHidden,
  isBlueTheme,
  selectedNode,
  onStartPresentation,
  onOpenSearch,
  onOpenCups,
  onOpenCurrentStage,
}: DrHarvyHostProps) {
  const [tipsOpen, setTipsOpen] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  // La portada inicial siempre permanece en paleta clara
  const effectiveBlue = isBlueTheme && !isIntroState;

  // Cerrar el panel de tips al abrir un modal o cambiar entre portada y mapa
  useEffect(() => {
    if (isHidden) {
      setTipsOpen(false);
    }
  }, [isHidden]);

  // Al cambiar entre portada y mapa, volvemos a mostrar un mensaje breve contextual
  useEffect(() => {
    setBubbleDismissed(false);
  }, [isIntroState]);

  const contextMessage = isIntroState
    ? '¡Hola! Soy el Dr. Harvy. Haz clic en el logo central para desplegar las rutas de Ecoimagen Salud.'
    : selectedNode.level === 0
      ? 'Elige una ruta en el mapa o filtra por sede arriba para guiar tu presentación.'
      : `Estás en ${selectedNode.title}. Ábrelo en grande para recorrer el flujo paso a paso.`;

  return (
    <AnimatePresence>
      {!isHidden && (
        <motion.aside
          key="dr-harvy-host"
          aria-label="Anfitrión interactivo Dr. Harvy"
          initial={{ opacity: 0, y: 28, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className={`pointer-events-none fixed z-30 flex flex-col items-end ${
            isIntroState
              ? 'right-3 bottom-3 pb-[env(safe-area-inset-bottom)] sm:right-7 sm:bottom-6'
              : 'right-3 bottom-[114px] pb-[env(safe-area-inset-bottom)] sm:right-5 sm:bottom-[86px]'
          }`}
        >
          {/* Tarjeta interactiva de tips y accesos rápidos al hacer clic en Dr. Harvy */}
          <AnimatePresence>
            {tipsOpen && !isMinimized && (
              <motion.div
                key="harvy-tips-panel"
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className={`pointer-events-auto mb-2.5 w-[282px] overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-xl sm:w-[310px] ${
                  effectiveBlue
                    ? 'border-white/24 bg-[#07264a]/94 text-white'
                    : 'border-[#0b5cab]/22 bg-white/96 text-slate-900'
                }`}
              >
                <div
                  className="flex items-center justify-between gap-2 px-4 py-3 text-white"
                  style={{
                    background:
                      'linear-gradient(135deg, #0a3362 0%, #0b5cab 100%)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-white/18">
                      <Sparkles className="h-4 w-4 text-sky-200" />
                    </span>
                    <div>
                      <p className="font-display text-xs leading-tight font-extrabold">
                        Guía rápida · Dr. Harvy
                      </p>
                      <p className="text-[10px] font-medium text-sky-100/90">
                        Tu salud en manos expertas
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTipsOpen(false)}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-xl bg-white/14 text-white transition-colors hover:bg-white/25"
                    aria-label="Cerrar guía del Dr. Harvy"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="space-y-3 p-3.5">
                  {/* Tips breves de navegación */}
                  <ul
                    className={`space-y-1.5 text-[11.5px] leading-snug ${
                      effectiveBlue ? 'text-blue-100/90' : 'text-slate-600'
                    }`}
                  >
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0b5cab]" />
                      <span>
                        Usa{' '}
                        <strong
                          className={
                            effectiveBlue ? 'text-white' : 'text-[#0a3362]'
                          }
                        >
                          ← / →
                        </strong>{' '}
                        para avanzar el recorrido guiado y{' '}
                        <strong
                          className={
                            effectiveBlue ? 'text-white' : 'text-[#0a3362]'
                          }
                        >
                          Backspace
                        </strong>{' '}
                        para volver al nivel anterior.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0b5cab]" />
                      <span>
                        Toca cualquier código{' '}
                        <strong
                          className={
                            effectiveBlue ? 'text-white' : 'text-[#0a3362]'
                          }
                        >
                          CUPS
                        </strong>{' '}
                        para consultar su descripción oficial (Res. 2706 de
                        2025).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0b5cab]" />
                      <span>
                        Las tarjetas de estudios abren en{' '}
                        <strong
                          className={
                            effectiveBlue ? 'text-white' : 'text-[#0a3362]'
                          }
                        >
                          vista orbital
                        </strong>{' '}
                        y las rutas clínicas en flujo vertical con scroll.
                      </span>
                    </li>
                  </ul>

                  {/* Botones de acción rápida */}
                  <div className="grid grid-cols-1 gap-1.5 pt-0.5">
                    {isIntroState ? (
                      <button
                        type="button"
                        onClick={() => {
                          setTipsOpen(false);
                          onStartPresentation();
                        }}
                        className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[#0a3362] px-3 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0b5cab]"
                      >
                        <span className="flex items-center gap-2">
                          <Compass className="h-3.5 w-3.5" />
                          Comenzar presentación ahora
                        </span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setTipsOpen(false);
                          onOpenCurrentStage();
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-2 text-xs font-bold transition-colors ${
                          effectiveBlue
                            ? 'bg-white text-[#0a3362] hover:bg-blue-50'
                            : 'bg-[#0a3362] text-white hover:bg-[#0b5cab]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">
                            Abrir: {selectedNode.title}
                          </span>
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    )}

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setTipsOpen(false);
                          onOpenSearch();
                        }}
                        className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11.5px] font-bold transition-colors ${
                          effectiveBlue
                            ? 'border-white/20 bg-white/10 text-white hover:bg-white/18'
                            : 'border-[#0b5cab]/20 bg-[#dfecfa]/60 text-[#0a3362] hover:bg-[#dfecfa]'
                        }`}
                      >
                        <Search className="h-3.5 w-3.5" />
                        <span>Buscar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTipsOpen(false);
                          onOpenCups();
                        }}
                        className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11.5px] font-bold transition-colors ${
                          effectiveBlue
                            ? 'border-white/20 bg-white/10 text-white hover:bg-white/18'
                            : 'border-[#0b5cab]/20 bg-[#dfecfa]/60 text-[#0a3362] hover:bg-[#dfecfa]'
                        }`}
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>CUPS (232)</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Globo breve de bienvenida / contexto cuando no está abierto el panel de tips */}
          <AnimatePresence>
            {!tipsOpen && !bubbleDismissed && !isMinimized && (
              <motion.div
                key={`harvy-bubble-${isIntroState ? 'intro' : selectedNode.id}`}
                initial={{ opacity: 0, y: 8, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.94 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-auto relative mb-2 max-w-[235px] rounded-2xl border px-3 py-2 shadow-lg backdrop-blur-md sm:max-w-[265px] sm:px-3.5 sm:py-2.5 ${
                  effectiveBlue
                    ? 'border-white/25 bg-[#082b54]/92 text-white'
                    : 'border-[#0b5cab]/20 bg-white/95 text-slate-800'
                }`}
              >
                <div className="flex items-start gap-2">
                  <button
                    type="button"
                    onClick={() => setTipsOpen(true)}
                    className="flex-1 cursor-pointer text-left"
                  >
                    <span
                      className={`block text-[10px] font-extrabold tracking-wider uppercase ${
                        effectiveBlue ? 'text-sky-200' : 'text-[#0b5cab]'
                      }`}
                    >
                      Dr. Harvy · Guía
                    </span>
                    <p className="mt-0.5 text-[11.5px] leading-snug font-medium">
                      {contextMessage}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBubbleDismissed(true)}
                    aria-label="Ocultar mensaje del Dr. Harvy"
                    className={`flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors ${
                      effectiveBlue
                        ? 'text-blue-200 hover:bg-white/15 hover:text-white'
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                    }`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
                {/* Piquito del globo apuntando a Dr. Harvy */}
                <span
                  aria-hidden="true"
                  className={`absolute right-7 -bottom-1.5 h-3 w-3 rotate-45 border-r border-b ${
                    effectiveBlue
                      ? 'border-white/25 bg-[#082b54]'
                      : 'border-[#0b5cab]/20 bg-white'
                  }`}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Personaje Dr. Harvy (expandido) o píldora compacta (minimizado) */}
          {isMinimized ? (
            <motion.button
              key="harvy-minimized-pill"
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsMinimized(false)}
              className={`pointer-events-auto flex cursor-pointer items-center gap-2 rounded-full border py-1 pr-3 pl-1 shadow-lg backdrop-blur-md transition-colors ${
                effectiveBlue
                  ? 'border-white/30 bg-[#082b54]/92 text-white hover:bg-[#0b3d75]'
                  : 'border-[#0b5cab]/25 bg-white/95 text-[#0a3362] hover:bg-[#dfecfa]/80'
              }`}
              title="Mostrar al Dr. Harvy"
              aria-label="Mostrar anfitrión Dr. Harvy"
            >
              <span className="h-8 w-8 overflow-hidden rounded-full border border-[#0b5cab]/25 bg-sky-50">
                <img
                  src={HARVY_IMAGE_URL}
                  alt="Dr. Harvy"
                  className="h-full w-full object-cover object-top"
                  draggable={false}
                />
              </span>
              <span className="font-display text-xs font-extrabold">
                Dr. Harvy
              </span>
              <MessageCircle className="h-3.5 w-3.5 opacity-80" />
            </motion.button>
          ) : (
            <div className="pointer-events-auto relative flex flex-col items-end">
              {/* Botón discreto para minimizar al Dr. Harvy si el presentador necesita el espacio */}
              <button
                type="button"
                onClick={() => {
                  setTipsOpen(false);
                  setIsMinimized(true);
                }}
                title="Minimizar al Dr. Harvy"
                aria-label="Minimizar al Dr. Harvy"
                className={`absolute -top-1 -left-1 z-20 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border shadow-xs transition-all hover:scale-110 ${
                  effectiveBlue
                    ? 'border-white/25 bg-[#082b54]/90 text-blue-100 hover:text-white'
                    : 'border-slate-200 bg-white/95 text-slate-500 hover:text-[#0a3362]'
                }`}
              >
                <Minimize2 className="h-3 w-3" />
              </button>

              <motion.button
                type="button"
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                onClick={() => {
                  setTipsOpen((prev) => !prev);
                  setBubbleDismissed(true);
                }}
                className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
                title="Haz clic en el Dr. Harvy para ver tips de navegación"
                aria-label="Abrir guía rápida del Dr. Harvy"
                aria-expanded={tipsOpen}
              >
                <img
                  src={HARVY_IMAGE_URL}
                  alt="Dr. Harvy — Tu salud en manos expertas"
                  draggable={false}
                  className={`select-none object-contain transition-all duration-300 ${
                    isIntroState
                      ? 'h-[158px] sm:h-[215px] md:h-[245px]'
                      : 'h-[108px] sm:h-[146px] md:h-[168px]'
                  }`}
                  style={{
                    filter: effectiveBlue
                      ? 'drop-shadow(0 14px 22px rgba(3, 18, 38, 0.55))'
                      : 'drop-shadow(0 12px 18px rgba(10, 51, 98, 0.22))',
                  }}
                />
                {/* Etiqueta sutil en la base */}
                <span
                  className={`-mt-2 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold shadow-sm backdrop-blur-md transition-colors ${
                    effectiveBlue
                      ? 'border-white/30 bg-[#082b54]/92 text-white group-hover:bg-white group-hover:text-[#0a3362]'
                      : 'border-[#0b5cab]/22 bg-white/95 text-[#0a3362] group-hover:bg-[#0a3362] group-hover:text-white'
                  }`}
                >
                  <MessageCircle className="h-2.5 w-2.5" />
                  <span>Dr. Harvy</span>
                </span>
              </motion.button>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
