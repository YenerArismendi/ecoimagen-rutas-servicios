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
  readonly isBlueTheme: boolean;
  readonly onClose: () => void;
  readonly onSelectNode: (nodeId: string) => void;
}

export function QuickSearchModal({
  open,
  catalog,
  isBlueTheme,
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
            <div
              className={`flex items-center gap-3 border-b px-4 py-3.5 ${
                isBlueTheme ? 'border-white/15' : 'border-slate-200/75'
              }`}
            >
              <Search
                className={`h-4.5 w-4.5 shrink-0 ${
                  isBlueTheme ? 'text-white' : 'text-[#0b5cab]'
                }`}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar ruta, examen, especialidad o código CUPS (ej. 881332, Troponina, CURB-65)..."
                className={`w-full bg-transparent text-sm focus:outline-none ${
                  isBlueTheme
                    ? 'text-white placeholder:text-blue-200/70'
                    : 'text-[#0b2a4d] placeholder:text-slate-400'
                }`}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar buscador"
                className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full ${
                  isBlueTheme
                    ? 'text-blue-100 hover:bg-white/15 hover:text-white'
                    : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="slim-scroll max-h-[70dvh] overflow-y-auto p-2.5 sm:max-h-[58vh]">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p
                    className={`text-sm font-semibold ${
                      isBlueTheme ? 'text-white' : 'text-[#0a3362]'
                    }`}
                  >
                    No encontramos coincidencias con “{query}”.
                  </p>
                  <p
                    className={`mt-1 text-xs ${
                      isBlueTheme ? 'text-blue-100/75' : 'text-slate-400'
                    }`}
                  >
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
                          className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                            isBlueTheme
                              ? 'hover:bg-white/14'
                              : 'hover:bg-[#dfecfa]/70'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                isBlueTheme ? 'bg-white text-[#0a3362]' : ''
                              }`}
                              style={
                                isBlueTheme
                                  ? undefined
                                  : {
                                      backgroundColor: palette.accentSoft,
                                      color: palette.accent,
                                    }
                              }
                            >
                              <CategoryIcon icon={node.icon} className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`truncate text-sm font-bold ${
                                    isBlueTheme ? 'text-white' : 'text-[#0a3362]'
                                  }`}
                                >
                                  {node.title}
                                </span>
                                <span
                                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                    isBlueTheme ? 'bg-white/18 text-white' : ''
                                  }`}
                                  style={
                                    isBlueTheme
                                      ? undefined
                                      : {
                                          backgroundColor: palette.badgeBg,
                                          color: palette.badgeText,
                                        }
                                  }
                                >
                                  {node.badge}
                                </span>
                              </div>
                              <p
                                className={`truncate text-xs ${
                                  isBlueTheme ? 'text-blue-100/80' : 'text-slate-500'
                                }`}
                              >
                                {node.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                              isBlueTheme
                                ? 'text-blue-200/70 group-hover:text-white'
                                : 'text-slate-300 group-hover:text-[#0b5cab]'
                            }`}
                          />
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
