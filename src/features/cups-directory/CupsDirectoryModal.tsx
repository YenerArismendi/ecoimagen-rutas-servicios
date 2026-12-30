import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Search, X } from 'lucide-react';
import { CUPS_DIRECTORY } from '../../data/cups-directory.data';

interface CupsDirectoryModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function CupsDirectoryModal({ open, onClose }: CupsDirectoryModalProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = normalize(query);
    if (!q) return CUPS_DIRECTORY;
    return CUPS_DIRECTORY.filter(
      (entry) =>
        normalize(entry.code).includes(q) ||
        normalize(entry.description).includes(q),
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cups-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0a3362]/42 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label="Tabla de códigos CUPS"
            initial={{ opacity: 0, scale: 0.94, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[24px] border border-white/80 bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl sm:h-[84vh] sm:rounded-[26px] sm:pb-0"
          >
            <div className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#0a3362] to-[#0b5cab] px-4 py-4 text-white sm:gap-4 sm:px-6 sm:py-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/18">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-extrabold">
                    Tabla de códigos CUPS
                  </h2>
                  <p className="mt-0.5 text-xs text-blue-100">
                    {CUPS_DIRECTORY.length} códigos · Resolución 2706 de 2025 · Valida con facturación antes de usar en RIPS o contratos.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar tabla de códigos CUPS"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-slate-200/80 bg-[#f4f8fd] px-6 py-3.5">
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#0b5cab]/25 bg-white px-3.5 py-2.5 shadow-2xs">
                <Search className="h-4 w-4 text-[#0b5cab]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por código (ej. 881332) o descripción (ej. ecografía, mamografía, troponina)..."
                  className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <span className="font-mono-code shrink-0 rounded-full bg-[#dfecfa] px-2.5 py-0.5 text-[11px] font-bold text-[#0a3362]">
                  {filtered.length} resultados
                </span>
              </div>
            </div>

            <div className="slim-scroll flex-1 overflow-y-auto px-6 py-3">
              {filtered.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-500">
                  Ningún código coincide con “{query}”. Prueba con otra palabra.
                </p>
              ) : (
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="sticky top-0 bg-white">
                    <tr className="border-b-2 border-[#0a3362]/15 text-xs tracking-wider text-[#0a3362] uppercase">
                      <th className="py-2.5 pr-4 font-bold">Código</th>
                      <th className="py-2.5 font-bold">Descripción oficial</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((entry) => (
                      <tr
                        key={entry.code}
                        className="transition-colors hover:bg-[#f1f6fc]"
                      >
                        <td className="font-mono-code py-2.5 pr-4 font-bold whitespace-nowrap text-[#0b5cab]">
                          {entry.code}
                        </td>
                        <td className="py-2.5 text-slate-700">
                          {entry.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

