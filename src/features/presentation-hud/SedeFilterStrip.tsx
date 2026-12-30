import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import type { SedeCode, SedeInfo } from '../../contracts/flowchart.contract';
import { resolveCupsCode } from '../../data/cups-directory.data';

interface SedeFilterStripProps {
  readonly sedes: readonly SedeInfo[];
  readonly activeSede: SedeCode | null;
  readonly isBlueTheme: boolean;
  readonly onToggleSede: (code: SedeCode) => void;
  readonly onClearSede: () => void;
}

export function SedeFilterStrip({
  sedes,
  activeSede,
  isBlueTheme,
  onToggleSede,
  onClearSede,
}: SedeFilterStripProps) {
  const currentSede = sedes.find((s) => s.code === activeSede) ?? null;

  return (
    <div className="pointer-events-none fixed top-[60px] right-3 left-3 z-20 flex flex-col items-start gap-2 sm:top-[78px] sm:right-4 sm:left-4">
      {/* Píldoras de sedes con scroll horizontal limpio en móvil */}
      <div
        role="group"
        aria-label="Filtrar servicios por sede"
        className="glass-panel no-scrollbar pointer-events-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl px-2 py-1.5 sm:px-2.5"
      >
        <span
          className={`hidden items-center gap-1 pl-1 text-[11px] font-bold tracking-wide uppercase sm:inline-flex ${
            isBlueTheme ? 'text-white/90' : 'text-[#0a3362]/75'
          }`}
        >
          <MapPin
            className={`h-3.5 w-3.5 ${
              isBlueTheme ? 'text-white' : 'text-[#0b5cab]'
            }`}
          />
          Sedes:
        </span>

        {sedes.map((sede) => {
          const isPressed = activeSede === sede.code;
          return (
            <button
              key={sede.code}
              type="button"
              aria-pressed={isPressed}
              onClick={() => onToggleSede(sede.code)}
              className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-all duration-200"
              style={
                isPressed
                  ? isBlueTheme
                    ? {
                        backgroundColor: '#ffffff',
                        color: '#0a3362',
                        boxShadow: '0 6px 16px -6px rgba(0,0,0,0.45)',
                      }
                    : {
                        backgroundColor: sede.color,
                        color: '#ffffff',
                        boxShadow: `0 6px 16px -6px ${sede.color}`,
                      }
                  : isBlueTheme
                    ? {
                        backgroundColor: 'rgba(255, 255, 255, 0.14)',
                        color: '#ffffff',
                      }
                    : {
                        backgroundColor: sede.softBg,
                        color: sede.color,
                      }
              }
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: isPressed
                    ? isBlueTheme
                      ? sede.color
                      : '#ffffff'
                    : isBlueTheme
                      ? '#ffffff'
                      : sede.color,
                }}
              />
              <span>{sede.name}</span>
              <span
                className={`hidden text-[10.5px] font-medium md:inline ${
                  isPressed
                    ? isBlueTheme
                      ? 'text-[#4c627d]'
                      : 'text-white/85'
                    : isBlueTheme
                      ? 'text-blue-100/80'
                      : 'text-slate-500'
                }`}
              >
                · {sede.location}
              </span>
            </button>
          );
        })}

        {activeSede && (
          <button
            type="button"
            onClick={onClearSede}
            className="ml-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-200/75 text-slate-600 transition-colors hover:bg-slate-900 hover:text-white"
            title="Quitar filtro de sede"
            aria-label="Quitar filtro de sede"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Tarjeta desplegable con portafolio completo de la sede seleccionada */}
      <AnimatePresence>
        {currentSede && (
          <motion.div
            key={currentSede.code}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel-strong pointer-events-auto w-full max-w-3xl overflow-hidden rounded-2xl"
            style={{ borderTop: `4px solid ${currentSede.color}` }}
          >
            <div className="flex items-start justify-between gap-3 px-4 pt-3 pb-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2
                    className={`font-display text-sm font-extrabold ${
                      isBlueTheme ? 'text-white' : ''
                    }`}
                    style={isBlueTheme ? undefined : { color: currentSede.color }}
                  >
                    Sede {currentSede.name}
                  </h2>
                  <span
                    className={`text-xs ${
                      isBlueTheme ? 'text-blue-100/80' : 'text-slate-500'
                    }`}
                  >
                    {currentSede.location} · {currentSede.services.length}{' '}
                    servicios
                  </span>
                </div>
                {currentSede.note && (
                  <p
                    className={`mt-1 text-xs leading-snug font-medium ${
                      isBlueTheme ? 'text-blue-50' : 'text-slate-700'
                    }`}
                  >
                    {currentSede.note}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClearSede}
                aria-label="Cerrar resumen de sede"
                className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full ${
                  isBlueTheme
                    ? 'text-blue-100 hover:bg-white/15 hover:text-white'
                    : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`slim-scroll max-h-[36dvh] overflow-y-auto border-t px-3.5 py-2.5 sm:max-h-40 sm:px-4 ${
                isBlueTheme ? 'border-white/15' : 'border-slate-200/70'
              }`}
            >
              <div className="grid grid-cols-1 gap-x-4 gap-y-1 text-xs sm:grid-cols-2 lg:grid-cols-3">
                {currentSede.services.map((service) => (
                  <div
                    key={service}
                    className={`flex items-center justify-between gap-2 py-0.5 ${
                      isBlueTheme ? 'text-white/95' : 'text-slate-700'
                    }`}
                  >
                    <span className="truncate">{service}</span>
                    <span
                      className={`font-mono-code shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        isBlueTheme
                          ? 'bg-white/18 text-white'
                          : 'bg-[#dfecfa] text-[#0a3362]'
                      }`}
                    >
                      {resolveCupsCode(service)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

