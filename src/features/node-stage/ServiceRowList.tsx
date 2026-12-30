import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Info, MapPin, Sparkles, X } from 'lucide-react';
import type {
  BranchThemePalette,
  ExternalProviderKind,
  SedeCode,
  SedeInfo,
  ServiceRowItem,
} from '../../contracts/flowchart.contract';
import { lookupCupsDescriptions } from '../../data/cups-directory.data';

interface ServiceRowListProps {
  readonly items: readonly ServiceRowItem[];
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
  readonly palette: BranchThemePalette;
}

const EXTERNAL_LABELS: Record<ExternalProviderKind, string> = {
  pet: 'Convenio PET CT Cúcuta',
  vir: 'Virtual',
  tel: 'Por teléfono',
  eme: 'Emermóvil',
  nd: 'Sede por definir',
};

function SedeBadges({
  item,
  sedesMap,
  activeSede,
}: {
  readonly item: ServiceRowItem;
  readonly sedesMap: ReadonlyMap<SedeCode, SedeInfo>;
  readonly activeSede: SedeCode | null;
}) {
  if (item.sedes.length === 0) {
    return (
      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
        {item.externalKind
          ? EXTERNAL_LABELS[item.externalKind]
          : 'Sede por definir'}
      </span>
    );
  }

  return (
    <>
      {item.sedes.map((code) => {
        const sede = sedesMap.get(code);
        if (!sede) return null;
        const isFocusedSede = activeSede === code;

        return (
          <span
            key={code}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-all"
            style={{
              backgroundColor: isFocusedSede ? sede.color : sede.softBg,
              color: isFocusedSede ? '#ffffff' : sede.color,
              boxShadow: isFocusedSede
                ? `0 0 0 2px #fff, 0 0 0 3.5px ${sede.color}`
                : undefined,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: isFocusedSede ? '#ffffff' : sede.color,
              }}
            />
            {sede.shortName}
          </span>
        );
      })}
    </>
  );
}

/**
 * Vista orgánica tipo "Cápsulas + Tarjeta Spotlight" para catálogos amplios (>= 6 ítems):
 * - Elimina el aspecto rígido/cuadriculado y la repetición de sedes en cada caja.
 * - Al seleccionar cualquier estudio o código CUPS, la información oficial aparece
 *   en una tarjeta destacada dedicada (nunca se oculta ni se solapa con otros ítems).
 */
function OrganicCatalogShowcase({
  items,
  sedesMap,
  activeSede,
  palette,
}: ServiceRowListProps) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const selectedItem =
    selectedIdx >= 0 && selectedIdx < items.length ? items[selectedIdx] : null;

  const selectedDescriptions = useMemo(
    () => (selectedItem ? lookupCupsDescriptions(selectedItem.cups) : []),
    [selectedItem],
  );

  // Detectar si todos los ítems comparten exactamente las mismas sedes para mostrar un resumen limpio
  const sharedSedeCodes = useMemo(() => {
    if (items.length === 0) return null;
    const firstKey = items[0].sedes.join(',');
    if (!firstKey) return null;
    const allMatch = items.every((i) => i.sedes.join(',') === firstKey);
    return allMatch ? items[0].sedes : null;
  }, [items]);

  return (
    <div className="space-y-4">
      {/* Tarjeta Spotlight interactiva: muestra el detalle oficial CUPS y sedes sin solapar nada */}
      <AnimatePresence mode="wait">
        {selectedItem && (
          <motion.div
            key={`${selectedItem.name}-${selectedIdx}`}
            initial={{ opacity: 0, y: 8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border-2 bg-white p-4 shadow-md sm:p-5"
            style={{
              borderColor: palette.accent,
              boxShadow: `0 18px 40px -22px ${palette.glow}`,
            }}
          >
            {/* Resplandor decorativo sutil del color de la tarjeta */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-25 blur-2xl"
              style={{
                background: `radial-gradient(circle, ${palette.accent} 0%, transparent 70%)`,
              }}
            />

            <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide uppercase"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.badgeText,
                    }}
                  >
                    <Sparkles className="h-3 w-3" />
                    Detalle del estudio seleccionado
                  </span>
                  <span
                    className="font-mono-code inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-extrabold text-white shadow-2xs"
                    style={{
                      background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                    }}
                  >
                    CUPS {selectedItem.cups}
                  </span>
                </div>

                <h5 className="font-display mt-2 text-lg leading-snug font-extrabold text-slate-900 sm:text-xl">
                  {selectedItem.name}
                  {selectedItem.note && (
                    <span className="ml-2 text-sm font-medium text-slate-500">
                      ({selectedItem.note})
                    </span>
                  )}
                </h5>

                {/* Descripción oficial CUPS */}
                {selectedDescriptions.length > 0 ? (
                  <div
                    className="mt-2.5 rounded-2xl border px-3.5 py-2.5 text-xs sm:text-[13px]"
                    style={{
                      backgroundColor: palette.accentSoft,
                      borderColor: palette.border,
                    }}
                  >
                    <div
                      className="mb-1 flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider uppercase"
                      style={{ color: palette.accent }}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Descripción oficial · Resolución 2706 de 2025
                    </div>
                    <ul className="space-y-1">
                      {selectedDescriptions.map((entry) => (
                        <li
                          key={entry.code}
                          className="flex flex-wrap items-baseline gap-2 text-slate-700"
                        >
                          <span
                            className="font-mono-code font-extrabold"
                            style={{ color: palette.accent }}
                          >
                            {entry.code}
                          </span>
                          <span>{entry.description}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="mt-1.5 text-xs text-slate-500">
                    Referencia CUPS: <strong>{selectedItem.cups}</strong>.
                  </p>
                )}

                {/* Sedes donde se realiza */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    Sedes habilitadas:
                  </span>
                  <SedeBadges
                    item={selectedItem}
                    sedesMap={sedesMap}
                    activeSede={activeSede}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIdx(-1)}
                aria-label="Ocultar detalle destacado"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center self-end rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800 sm:self-start"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Franja informativa de sedes compartidas (evita repetir las mismas etiquetas 16 veces) */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-xs font-medium text-slate-500">
          Selecciona cualquier cápsula para ver su descripción oficial CUPS y sedes:
        </p>
        {sharedSedeCodes && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400">
              Todos en:
            </span>
            {sharedSedeCodes.map((code) => {
              const s = sedesMap.get(code);
              if (!s) return null;
              return (
                <span
                  key={code}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold"
                  style={{ backgroundColor: s.softBg, color: s.color }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.shortName}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Nube orgánica fluida de cápsulas (sin cuadrícula rígida) */}
      <div className="flex flex-wrap gap-2.5">
        {items.map((item, idx) => {
          const isSelected = idx === selectedIdx;
          const matchesSede = !activeSede || item.sedes.includes(activeSede);

          return (
            <motion.button
              key={`${item.name}-${idx}`}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedIdx(isSelected ? -1 : idx)}
              aria-pressed={isSelected}
              className={`group inline-flex max-w-full cursor-pointer items-center gap-2.5 rounded-full border px-3.5 py-2 text-left transition-all duration-200 ${
                matchesSede ? 'opacity-100' : 'opacity-30'
              } ${
                isSelected
                  ? 'border-transparent text-white shadow-md'
                  : 'border-slate-200/90 bg-white text-slate-800 shadow-2xs hover:shadow-sm'
              }`}
              style={
                isSelected
                  ? {
                      background: `linear-gradient(135deg, ${palette.gradientFrom}, ${palette.gradientTo})`,
                      boxShadow: `0 12px 24px -10px ${palette.glow}`,
                    }
                  : {
                      borderColor:
                        activeSede && matchesSede
                          ? palette.border
                          : 'rgba(15, 23, 42, 0.1)',
                    }
              }
            >
              {/* Punto de color o puntos de sedes cuando varían entre ítems */}
              {!sharedSedeCodes && item.sedes.length > 0 ? (
                <span className="flex shrink-0 items-center gap-0.5">
                  {item.sedes.map((code) => {
                    const s = sedesMap.get(code);
                    if (!s) return null;
                    return (
                      <span
                        key={code}
                        className="h-2 w-2 rounded-full ring-1 ring-white"
                        style={{
                          backgroundColor: isSelected ? '#ffffff' : s.color,
                        }}
                      />
                    );
                  })}
                </span>
              ) : (
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: isSelected ? '#ffffff' : palette.accent,
                  }}
                />
              )}

              <span className="truncate text-[13px] font-semibold">
                {item.name}
              </span>

              {item.note && (
                <span
                  className={`hidden truncate text-[11px] sm:inline ${
                    isSelected ? 'text-white/85' : 'text-slate-400'
                  }`}
                >
                  · {item.note}
                </span>
              )}

              <span
                className={`font-mono-code inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold transition-colors ${
                  isSelected ? 'bg-white/22 text-white' : ''
                }`}
                style={
                  isSelected
                    ? undefined
                    : {
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }
                }
              >
                <span>{item.cups}</span>
                <Info className="h-3 w-3 opacity-80" />
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Vista de filas suaves con acordeón interno (sin solapamiento) para listas cortas (< 6 ítems).
 */
function CompactServiceRows({
  items,
  sedesMap,
  activeSede,
  palette,
}: ServiceRowListProps) {
  const [expandedCupsKey, setExpandedCupsKey] = useState<string | null>(null);

  return (
    <ul className="space-y-2">
      {items.map((item, idx) => {
        const rowKey = `${item.name}-${idx}`;
        const matchesSede = !activeSede || item.sedes.includes(activeSede);
        const officialDescriptions = lookupCupsDescriptions(item.cups);
        const isCupsOpen = expandedCupsKey === rowKey;

        return (
          <li
            key={rowKey}
            className={`rounded-2xl border bg-white px-3.5 py-2.5 shadow-2xs transition-all duration-200 ${
              matchesSede ? 'opacity-100' : 'opacity-30'
            }`}
            style={{
              borderColor:
                isCupsOpen || (activeSede && matchesSede)
                  ? palette.accent
                  : 'rgba(15, 23, 42, 0.08)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-[200px] flex-1 flex-wrap items-center gap-2 text-[13.5px] leading-snug">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: palette.accent }}
                />
                <span className="font-semibold text-slate-800">
                  {item.name}
                </span>
                {item.note && (
                  <span className="text-[12px] text-slate-500">
                    ({item.note})
                  </span>
                )}

                <button
                  type="button"
                  onClick={() =>
                    officialDescriptions.length > 0 &&
                    setExpandedCupsKey(isCupsOpen ? null : rowKey)
                  }
                  disabled={officialDescriptions.length === 0}
                  title={
                    officialDescriptions.length > 0
                      ? 'Clic para ver descripción oficial CUPS (Res. 2706 de 2025)'
                      : 'Referencia CUPS'
                  }
                  className={`font-mono-code inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold transition-all ${
                    officialDescriptions.length > 0
                      ? 'cursor-pointer hover:scale-[1.03]'
                      : 'cursor-default bg-slate-100 text-slate-500'
                  }`}
                  style={
                    officialDescriptions.length > 0
                      ? isCupsOpen
                        ? { backgroundColor: palette.accent, color: '#ffffff' }
                        : {
                            backgroundColor: palette.badgeBg,
                            color: palette.badgeText,
                          }
                      : undefined
                  }
                >
                  <span>{item.cups}</span>
                  {officialDescriptions.length > 0 && (
                    <Info className="h-3 w-3 opacity-80" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <SedeBadges
                  item={item}
                  sedesMap={sedesMap}
                  activeSede={activeSede}
                />
              </div>
            </div>

            {/* Desplegable interno limpio (flujo normal, nunca se solapa con el siguiente ítem) */}
            <AnimatePresence initial={false}>
              {isCupsOpen && officialDescriptions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className="mt-2.5 rounded-xl border px-3.5 py-2.5 text-xs text-slate-800"
                    style={{
                      backgroundColor: palette.accentSoft,
                      borderColor: palette.border,
                    }}
                  >
                    <div
                      className="mb-1 flex items-center gap-1.5 text-[10px] font-extrabold tracking-wide uppercase"
                      style={{ color: palette.accent }}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      CUPS Oficial · Resolución 2706 de 2025
                    </div>
                    <ul className="space-y-1">
                      {officialDescriptions.map((entry) => (
                        <li key={entry.code} className="flex items-start gap-2">
                          <span
                            className="font-mono-code shrink-0 font-extrabold"
                            style={{ color: palette.accent }}
                          >
                            {entry.code}
                          </span>
                          <span className="text-slate-700">
                            {entry.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

export function ServiceRowList(props: ServiceRowListProps) {
  if (props.items.length >= 6) {
    return <OrganicCatalogShowcase {...props} />;
  }
  return <CompactServiceRows {...props} />;
}
