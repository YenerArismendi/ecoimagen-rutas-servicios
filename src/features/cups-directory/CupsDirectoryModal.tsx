import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Search, X } from 'lucide-react';
import { CUPS_DIRECTORY } from '../../data/cups-directory.data';

interface CupsDirectoryModalProps {
  readonly open: boolean;
  readonly isBlueTheme: boolean;
  readonly onClose: () => void;
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function CupsDirectoryModal({
  open,
  isBlueTheme,
  onClose,
}: CupsDirectoryModalProps) {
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
            className={`flex h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[24px] border pb-[env(safe-area-inset-bottom)] shadow-2xl sm:h-[84vh] sm:rounded-[26px] sm:pb-0 ${
              isBlueTheme
                ? 'border-white/30 bg-[#08284e] text-white'
                : 'border-white/80 bg-white text-[#0b2a4d]'
            }`}
          >
            <div
              className={`flex items-start justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 ${
                isBlueTheme
                  ? 'border-b border-white/15 bg-[#0a3362] text-white'
                  : 'bg-gradient-to-r from-[#0a3362] to-[#0b5cab] text-white'
              }`}
            >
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

            <div
              className={`border-b px-6 py-3.5 ${
                isBlueTheme
                  ? 'border-white/15 bg-[#0b3566]'
                  : 'border-slate-200/80 bg-[#f4f8fd]'
              }`}
            >
              <div
                className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 shadow-2xs ${
                  isBlueTheme
                    ? 'border-white/25 bg-[#08284e]'
                    : 'border-[#0b5cab]/25 bg-white'
                }`}
              >
                <Search
                  className={`h-4 w-4 ${
                    isBlueTheme ? 'text-white' : 'text-[#0b5cab]'
                  }`}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por código (ej. 881332) o descripción (ej. ecografía, mamografía, troponina)..."
                  className={`w-full bg-transparent text-sm focus:outline-none ${
                    isBlueTheme
                      ? 'text-white placeholder:text-blue-200/70'
                      : 'text-slate-900 placeholder:text-slate-400'
                  }`}
                />
                <span
                  className={`font-mono-code shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    isBlueTheme
                      ? 'bg-white text-[#0a3362]'
                      : 'bg-[#dfecfa] text-[#0a3362]'
                  }`}
                >
                  {filtered.length} resultados
                </span>
              </div>
            </div>

            <div className="slim-scroll flex-1 overflow-y-auto px-6 py-3">
              {filtered.length === 0 ? (
                <p
                  className={`py-12 text-center text-sm ${
                    isBlueTheme ? 'text-blue-100/80' : 'text-slate-500'
                  }`}
                >
                  Ningún código coincide con “{query}”. Prueba con otra palabra.
                </p>
              ) : (
                <table className="w-full border-collapse text-left text-sm">
                  <thead
                    className={`sticky top-0 ${
                      isBlueTheme ? 'bg-[#08284e]' : 'bg-white'
                    }`}
                  >
                    <tr
                      className={`border-b-2 text-xs tracking-wider uppercase ${
                        isBlueTheme
                          ? 'border-white/20 text-white'
                          : 'border-[#0a3362]/15 text-[#0a3362]'
                      }`}
                    >
                      <th className="py-2.5 pr-4 font-bold">Código</th>
                      <th className="py-2.5 font-bold">Descripción oficial</th>
                    </tr>
                  </thead>
                  <tbody
                    className={`divide-y ${
                      isBlueTheme ? 'divide-white/10' : 'divide-slate-100'
                    }`}
                  >
                    {filtered.map((entry) => (
                      <tr
                        key={entry.code}
                        className={`transition-colors ${
                          isBlueTheme
                            ? 'hover:bg-white/10'
                            : 'hover:bg-[#f1f6fc]'
                        }`}
                      >
                        <td
                          className={`font-mono-code py-2.5 pr-4 font-bold whitespace-nowrap ${
                            isBlueTheme ? 'text-sky-200' : 'text-[#0b5cab]'
                          }`}
                        >
                          {entry.code}
                        </td>
                        <td
                          className={`py-2.5 ${
                            isBlueTheme ? 'text-blue-50' : 'text-slate-700'
                          }`}
                        >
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

