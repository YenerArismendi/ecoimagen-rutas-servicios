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
  readonly isBlueTheme: boolean;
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
  isBlueTheme,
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
  const iconBtnClass = isBlueTheme
    ? 'flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-white transition-colors hover:bg-white/18 sm:h-8 sm:w-8'
    : 'flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#0a3362] transition-colors hover:bg-[#dfecfa] sm:h-8 sm:w-8';

  return (
    <footer className="pointer-events-none fixed right-3 bottom-2.5 left-3 z-30 flex flex-col gap-1.5 pb-[env(safe-area-inset-bottom)] sm:right-4 sm:bottom-3 sm:left-4 sm:gap-2">
      {/* Aviso permanente de urgencias Emermóvil 48h */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <aside
          aria-label="Remisión a urgencias"
          className={`pointer-events-auto inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] shadow-xs backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[11.5px] ${
            isBlueTheme
              ? 'border-red-300/45 bg-[#b0251c]/90 text-white'
              : 'border-[#b0251c]/35 bg-[#fcebe9]/95'
          }`}
        >
          <Siren
            className={`h-3.5 w-3.5 shrink-0 ${
              isBlueTheme ? 'text-white' : 'text-[#b0251c]'
            }`}
          />
          <span
            className={`truncate font-bold sm:hidden ${
              isBlueTheme ? 'text-white' : 'text-[#b0251c]'
            }`}
          >
            Urgencias: Emermóvil · Seg. 48h
          </span>
          <span
            className={`hidden truncate font-bold sm:inline ${
              isBlueTheme ? 'text-white' : 'text-[#b0251c]'
            }`}
          >
            {emergencyBannerTitle}:
          </span>
          <span
            className={`hidden truncate font-semibold md:inline ${
              isBlueTheme ? 'text-red-50' : 'text-[#0b2a4d]'
            }`}
          >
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
                  <ChevronRight
                    className={`h-3.5 w-3.5 ${
                      isBlueTheme ? 'text-white/35' : 'text-slate-300'
                    }`}
                  />
                )}
                <button
                  type="button"
                  onClick={() => onSelectBreadcrumb(crumb.id)}
                  className={`cursor-pointer rounded-xl px-2 py-1 font-semibold transition-colors ${
                    isLast
                      ? isBlueTheme
                        ? 'bg-white text-[#0a3362]'
                        : ''
                      : isBlueTheme
                        ? 'text-blue-100/80 hover:bg-white/15 hover:text-white'
                        : 'text-slate-500 hover:bg-[#dfecfa]/60 hover:text-[#0a3362]'
                  }`}
                  style={
                    isLast && !isBlueTheme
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
              className={iconBtnClass}
              title="Paso anterior (←)"
              aria-label="Paso anterior de presentación"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span
              className={`font-mono-code px-1.5 text-[11px] font-bold sm:px-2 ${
                isBlueTheme ? 'text-white' : 'text-[#0a3362]'
              }`}
            >
              {guidedPosition.current}/{guidedPosition.total}
            </span>
            <button
              type="button"
              onClick={() => onStepGuided(1)}
              className={`flex h-9 cursor-pointer items-center gap-1 rounded-xl px-3 text-[11.5px] font-bold transition-colors sm:h-8 sm:px-2.5 ${
                isBlueTheme
                  ? 'bg-white text-[#0a3362] hover:bg-blue-50'
                  : 'bg-[#0a3362] text-white hover:bg-[#0b5cab]'
              }`}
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
              className={iconBtnClass}
              title="Alejar"
              aria-label="Alejar vista"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span
              className={`font-mono-code hidden w-11 text-center text-[11px] font-semibold sm:inline-block ${
                isBlueTheme ? 'text-blue-100' : 'text-slate-500'
              }`}
            >
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={onZoomIn}
              className={iconBtnClass}
              title="Acercar"
              aria-label="Acercar vista"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <div
              className={`mx-0.5 h-4 w-px sm:mx-1 ${
                isBlueTheme ? 'bg-white/20' : 'bg-slate-200'
              }`}
            />

            <button
              type="button"
              onClick={onFitView}
              className={iconBtnClass}
              title="Encuadrar vista (F)"
              aria-label="Encuadrar diagrama"
            >
              <Scan className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onExpandAll}
              className={`hidden h-8 w-8 cursor-pointer items-center justify-center rounded-xl transition-colors sm:flex ${
                isBlueTheme
                  ? 'text-white hover:bg-white/18'
                  : 'text-[#0a3362] hover:bg-[#dfecfa]'
              }`}
              title="Desplegar todo el flujograma"
              aria-label="Desplegar todo el flujograma"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onCollapseToRoot}
              className={`hidden h-8 w-8 cursor-pointer items-center justify-center rounded-xl transition-colors sm:flex ${
                isBlueTheme
                  ? 'text-white hover:bg-white/18'
                  : 'text-[#0a3362] hover:bg-[#dfecfa]'
              }`}
              title="Recoger al nodo Usuario"
              aria-label="Recoger al nodo Usuario"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onResetPresentation}
              className={iconBtnClass}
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
