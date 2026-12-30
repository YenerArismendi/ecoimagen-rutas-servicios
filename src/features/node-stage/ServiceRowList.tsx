import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Info } from 'lucide-react';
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
  readonly columns?: 'auto' | 1 | 2 | 3;
}

const EXTERNAL_LABELS: Record<ExternalProviderKind, string> = {
  pet: 'Convenio PET CT Cúcuta',
  vir: 'Virtual',
  tel: 'Por teléfono',
  eme: 'Emermóvil',
  nd: 'Sede por definir',
};

export function ServiceRowList({
  items,
  sedesMap,
  activeSede,
  palette,
  columns = 'auto',
}: ServiceRowListProps) {
  const [expandedCupsKey, setExpandedCupsKey] = useState<string | null>(null);

  const gridClass =
    columns === 3 || (columns === 'auto' && items.length >= 12)
      ? 'grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3'
      : columns === 2 || (columns === 'auto' && items.length >= 4)
        ? 'grid grid-cols-1 gap-2.5 md:grid-cols-2'
        : 'grid grid-cols-1 gap-2';

  return (
    <ul className={gridClass}>
      {items.map((item, idx) => {
        const rowKey = `${item.name}-${idx}`;
        const matchesSede = !activeSede || item.sedes.includes(activeSede);
        const officialDescriptions = lookupCupsDescriptions(item.cups);
        const isCupsOpen = expandedCupsKey === rowKey;

        return (
          <li
            key={rowKey}
            className={`group rounded-2xl border bg-white/95 p-3 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
              matchesSede ? 'opacity-100' : 'opacity-30'
            }`}
            style={{
              borderColor:
                activeSede && matchesSede
                  ? palette.accent
                  : 'rgba(15, 23, 42, 0.08)',
              boxShadow:
                activeSede && matchesSede
                  ? `0 8px 20px -12px ${palette.glow}`
                  : undefined,
            }}
          >
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1 text-[13.5px] leading-snug">
                  <span
                    className={`font-semibold ${
                      activeSede && matchesSede
                        ? 'text-slate-950'
                        : 'text-slate-800'
                    }`}
                  >
                    {item.name}
                  </span>
                  {item.note && (
                    <span className="ml-1 text-[12px] text-slate-500">
                      ({item.note})
                    </span>
                  )}
                </div>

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
                  className={`font-mono-code inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-0.5 text-[10.5px] font-bold transition-all ${
                    officialDescriptions.length > 0
                      ? 'cursor-pointer hover:scale-[1.04]'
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

              {/* Etiquetas de sedes */}
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {item.sedes.length > 0 ? (
                  item.sedes.map((code) => {
                    const sede = sedesMap.get(code);
                    if (!sede) return null;
                    const isFocusedSede = activeSede === code;

                    return (
                      <span
                        key={code}
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-all"
                        style={{
                          backgroundColor: isFocusedSede
                            ? sede.color
                            : sede.softBg,
                          color: isFocusedSede ? '#ffffff' : sede.color,
                          boxShadow: isFocusedSede
                            ? `0 0 0 2px #fff, 0 0 0 3.5px ${sede.color}`
                            : undefined,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: isFocusedSede
                              ? '#ffffff'
                              : sede.color,
                          }}
                        />
                        {sede.shortName}
                      </span>
                    );
                  })
                ) : (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                    {item.externalKind
                      ? EXTERNAL_LABELS[item.externalKind]
                      : 'Sede por definir'}
                  </span>
                )}
              </div>
            </div>

            {/* Desplegable oficial de código CUPS */}
            <AnimatePresence initial={false}>
              {isCupsOpen && officialDescriptions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className="rounded-xl border px-3 py-2 text-xs text-slate-800"
                    style={{
                      backgroundColor: palette.accentSoft,
                      borderColor: palette.border,
                    }}
                  >
                    <div
                      className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-wide uppercase"
                      style={{ color: palette.accent }}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      CUPS Oficial · Res. 2706 de 2025
                    </div>
                    <ul className="space-y-1">
                      {officialDescriptions.map((entry) => (
                        <li key={entry.code} className="flex items-start gap-2">
                          <span
                            className="font-mono-code shrink-0 font-bold"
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
