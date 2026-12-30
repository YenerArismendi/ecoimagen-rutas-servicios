import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import type { FlowCatalogContract } from '../../contracts/flowchart.contract';
import { BRANCH_THEME_PALETTES } from '../../data/ecoimagen-routes.data';
import { searchCatalogNodes } from '../flow-engine/graph.selectors';
import { CategoryIcon } from '../../shared/ui/CategoryIcon';

interface QuickSearchModalProps {
  readonly open: boolean;
  readonly catalog: FlowCatalogContract;
  readonly onClose: () => void;
  readonly onSelectNode: (nodeId: string) => void;
}

export function QuickSearchModal({
  open,
  catalog,
  onClose,
  onSelectNode,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const results = useMemo(
    () => searchCatalogNodes(catalog, query),
    [catalog, query],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0a3362]/30 px-3 pt-4 backdrop-blur-xs sm:px-4 sm:pt-20"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Buscar ruta, servicio o código CUPS"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel-strong w-full max-w-xl overflow-hidden rounded-[24px]"
          >
            <div className="flex items-center gap-3 border-b border-slate-200/75 px-4 py-3.5">
              <Search className="h-4.5 w-4.5 shrink-0 text-[#0b5cab]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar ruta, examen, especialidad o código CUPS (ej. 881332, Troponina, CURB-65)..."
                className="w-full bg-transparent text-sm text-[#0b2a4d] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar buscador"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="slim-scroll max-h-[70dvh] overflow-y-auto p-2.5 sm:max-h-[58vh]">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-semibold text-[#0a3362]">
                    No encontramos coincidencias con “{query}”.
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Prueba con urológico, mamografía, materno, hemodinamia, 876802 o troponina.
                  </p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {results.map((node) => {
                    const palette = BRANCH_THEME_PALETTES[node.theme];
                    return (
                      <li key={node.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectNode(node.id);
                            onClose();
                          }}
                          className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors hover:bg-[#dfecfa]/70"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                              style={{
                                backgroundColor: palette.accentSoft,
                                color: palette.accent,
                              }}
                            >
                              <CategoryIcon icon={node.icon} className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-sm font-bold text-[#0a3362]">
                                  {node.title}
                                </span>
                                <span
                                  className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold"
                                  style={{
                                    backgroundColor: palette.badgeBg,
                                    color: palette.badgeText,
                                  }}
                                >
                                  {node.badge}
                                </span>
                              </div>
                              <p className="truncate text-xs text-slate-500">
                                {node.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0b5cab]" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
