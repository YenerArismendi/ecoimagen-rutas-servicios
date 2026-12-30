import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  Scan,
  Siren,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { FlowNodeContract } from '../../contracts/flowchart.contract';
import { BRANCH_THEME_PALETTES } from '../../data/ecoimagen-routes.data';

interface PresentationDockProps {
  readonly breadcrumbs: readonly FlowNodeContract[];
  readonly guidedPosition: { readonly current: number; readonly total: number };
  readonly scale: number;
  readonly emergencyBannerTitle: string;
  readonly emergencyBannerDetail: string;
  readonly onSelectBreadcrumb: (nodeId: string) => void;
  readonly onStepGuided: (direction: 1 | -1) => void;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
  readonly onFitView: () => void;
  readonly onExpandAll: () => void;
  readonly onCollapseToRoot: () => void;
  readonly onResetPresentation: () => void;
}

export function PresentationDock({
  breadcrumbs,
  guidedPosition,
  scale,
  emergencyBannerTitle,
  emergencyBannerDetail,
  onSelectBreadcrumb,
  onStepGuided,
  onZoomIn,
  onZoomOut,
  onFitView,
  onExpandAll,
  onCollapseToRoot,
  onResetPresentation,
}: PresentationDockProps) {
  return (
    <footer className="pointer-events-none fixed right-3 bottom-2.5 left-3 z-30 flex flex-col gap-1.5 pb-[env(safe-area-inset-bottom)] sm:right-4 sm:bottom-3 sm:left-4 sm:gap-2">
      {/* Aviso permanente de urgencias Emermóvil 48h */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <aside
          aria-label="Remisión a urgencias"
          className="pointer-events-auto inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#b0251c]/35 bg-[#fcebe9]/95 px-3 py-1 text-[11px] shadow-xs backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[11.5px]"
        >
          <Siren className="h-3.5 w-3.5 shrink-0 text-[#b0251c]" />
          <span className="truncate font-bold text-[#b0251c] sm:hidden">
            Urgencias: Emermóvil · Seg. 48h
          </span>
          <span className="hidden truncate font-bold text-[#b0251c] sm:inline">
            {emergencyBannerTitle}:
          </span>
          <span className="hidden truncate font-semibold text-[#0b2a4d] md:inline">
            {emergencyBannerDetail}
          </span>
        </aside>
      </div>

      {/* Fila principal del dock */}
      <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-2.5">
        {/* Ruta activa (Breadcrumbs interactivos con scroll táctil) */}
        <nav
          aria-label="Ruta seleccionada"
          className="glass-panel no-scrollbar pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl px-2.5 py-1.5 text-[11.5px] sm:px-3 sm:py-2 sm:text-xs"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            const palette = BRANCH_THEME_PALETTES[crumb.theme];

            return (
              <div key={crumb.id} className="flex shrink-0 items-center gap-1">
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                )}
                <button
                  type="button"
                  onClick={() => onSelectBreadcrumb(crumb.id)}
                  className={`cursor-pointer rounded-xl px-2 py-1 font-semibold transition-colors ${
                    isLast
                      ? ''
                      : 'text-slate-500 hover:bg-[#dfecfa]/60 hover:text-[#0a3362]'
                  }`}
                  style={
                    isLast
                      ? {
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }
                      : undefined
                  }
                >
                  {crumb.title}
                </button>
              </div>
            );
          })}
        </nav>

        {/* Controles de recorrido guiado y cámara */}
        <div className="pointer-events-auto flex items-center justify-between gap-2 sm:justify-end">
          <div className="glass-panel flex items-center gap-1 rounded-2xl p-1">
            <button
              type="button"
              onClick={() => onStepGuided(-1)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#0a3362] transition-colors hover:bg-[#dfecfa] sm:h-8 sm:w-8"
              title="Paso anterior (←)"
              aria-label="Paso anterior de presentación"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono-code px-1.5 text-[11px] font-bold text-[#0a3362] sm:px-2">
              {guidedPosition.current}/{guidedPosition.total}
            </span>
            <button
              type="button"
              onClick={() => onStepGuided(1)}
              className="flex h-9 cursor-pointer items-center gap-1 rounded-xl bg-[#0a3362] px-3 text-[11.5px] font-bold text-white transition-colors hover:bg-[#0b5cab] sm:h-8 sm:px-2.5"
              title="Siguiente paso (→)"
              aria-label="Siguiente paso de presentación"
            >
              <span>Siguiente</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="glass-panel flex items-center gap-0.5 rounded-2xl p-1">
            <button
              type="button"
              onClick={onZoomOut}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#0a3362] transition-colors hover:bg-[#dfecfa] sm:h-8 sm:w-8"
              title="Alejar"
              aria-label="Alejar vista"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="font-mono-code hidden w-11 text-center text-[11px] font-semibold text-slate-500 sm:inline-block">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={onZoomIn}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#0a3362] transition-colors hover:bg-[#dfecfa] sm:h-8 sm:w-8"
              title="Acercar"
              aria-label="Acercar vista"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <div className="mx-0.5 h-4 w-px bg-slate-200 sm:mx-1" />

            <button
              type="button"
              onClick={onFitView}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#0a3362] transition-colors hover:bg-[#dfecfa] sm:h-8 sm:w-8"
              title="Encuadrar vista (F)"
              aria-label="Encuadrar diagrama"
            >
              <Scan className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onExpandAll}
              className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-[#0a3362] transition-colors hover:bg-[#dfecfa] sm:flex"
              title="Desplegar todo el flujograma"
              aria-label="Desplegar todo el flujograma"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onCollapseToRoot}
              className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-[#0a3362] transition-colors hover:bg-[#dfecfa] sm:flex"
              title="Recoger al nodo Usuario"
              aria-label="Recoger al nodo Usuario"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onResetPresentation}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#0a3362] transition-colors hover:bg-[#dfecfa] sm:h-8 sm:w-8"
              title="Restablecer vista inicial"
              aria-label="Restablecer vista inicial"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
