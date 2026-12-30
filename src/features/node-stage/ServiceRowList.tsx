import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Info } from 'lucide-react';
import type {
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
}: ServiceRowListProps) {
  const [expandedCupsKey, setExpandedCupsKey] = useState<string | null>(null);

  return (
    <ul className="divide-y divide-slate-200/70">
      {items.map((item, idx) => {
        const rowKey = `${item.name}-${idx}`;
        const matchesSede =
          !activeSede || item.sedes.includes(activeSede);
        const officialDescriptions = lookupCupsDescriptions(item.cups);
        const isCupsOpen = expandedCupsKey === rowKey;

        return (
          <li
            key={rowKey}
            className={`py-2.5 transition-all duration-200 first:pt-1 last:pb-1 ${
              matchesSede ? 'opacity-100' : 'opacity-30'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-[200px] flex-1 flex-wrap items-center gap-1.5 text-[13.5px] leading-snug">
                <span
                  className={`font-medium ${
                    activeSede && matchesSede
                      ? 'text-[#0a3362] font-semibold'
                      : 'text-slate-800'
                  }`}
                >
                  {item.name}
                </span>

                {item.note && (
                  <span className="text-[12.5px] text-slate-500">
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
                  className={`font-mono-code inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all ${
                    officialDescriptions.length > 0
                      ? isCupsOpen
                        ? 'cursor-pointer bg-[#0a3362] text-white shadow-xs'
                        : 'cursor-pointer bg-[#dfecfa] text-[#0a3362] hover:bg-[#0b5cab] hover:text-white'
                      : 'cursor-default bg-slate-100 text-slate-500'
                  }`}
                >
                  <span>{item.cups}</span>
                  {officialDescriptions.length > 0 && (
                    <Info className="h-3 w-3 opacity-80" />
                  )}
                </button>
              </div>

              {/* Etiquetas de sedes */}
              <div className="flex flex-wrap items-center gap-1.5">
                {item.sedes.length > 0 ? (
                  item.sedes.map((code) => {
                    const sede = sedesMap.get(code);
                    if (!sede) return null;
                    const isFocusedSede = activeSede === code;

                    return (
                      <span
                        key={code}
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold transition-all"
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
                  animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="rounded-xl border border-[#0b5cab]/20 bg-[#f1f6fc] px-3.5 py-2.5 text-xs text-[#0b2a4d]">
                    <div className="mb-1 flex items-center gap-1.5 text-[10.5px] font-bold tracking-wide text-[#0b5cab] uppercase">
                      <BookOpen className="h-3.5 w-3.5" />
                      Descripción oficial CUPS · Res. 2706 de 2025
                    </div>
                    <ul className="space-y-1">
                      {officialDescriptions.map((entry) => (
                        <li key={entry.code} className="flex items-start gap-2">
                          <span className="font-mono-code shrink-0 font-bold text-[#0a3362]">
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

