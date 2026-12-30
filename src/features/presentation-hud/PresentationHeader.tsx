import {
  ArrowDownUp,
  ArrowLeftRight,
  BookOpen,
  CircleDot,
  Focus,
  GitBranch,
  Maximize2,
  Search,
} from 'lucide-react';
import type {
  ExpansionBehavior,
  FlowOrientation,
} from '../../contracts/flowchart.contract';
import type { BrandTheme } from '../../shared/hooks/useBrandTheme';
import { BrandThemeToggle } from '../../shared/ui/BrandThemeToggle';

interface PresentationHeaderProps {
  readonly organizationName: string;
  readonly organizationSubtitle: string;
  readonly visibleCount: number;
  readonly totalCount: number;
  readonly behavior: ExpansionBehavior;
  readonly orientation: FlowOrientation;
  readonly theme: BrandTheme;
  readonly onToggleTheme: () => void;
  readonly onOpenSearch: () => void;
  readonly onOpenCups: () => void;
  readonly onOpenCurrentStage: () => void;
  readonly onChangeBehavior: (behavior: ExpansionBehavior) => void;
  readonly onChangeOrientation: (orientation: FlowOrientation) => void;
}

export function PresentationHeader({
  organizationName,
  organizationSubtitle,
  visibleCount,
  totalCount,
  behavior,
  orientation,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenCups,
  onOpenCurrentStage,
  onChangeBehavior,
  onChangeOrientation,
}: PresentationHeaderProps) {
  const isBlue = theme === 'blue';

  return (
    <header className="pointer-events-none fixed top-2.5 right-3 left-3 z-30 flex items-center justify-between gap-2 sm:top-3 sm:right-4 sm:left-4 sm:gap-3">
      {/* Identidad Oficial Ecoimagen Salud */}
      <div className="glass-panel-strong pointer-events-auto flex min-w-0 items-center gap-2 rounded-2xl px-2.5 py-1.5 sm:gap-3 sm:px-3.5 sm:py-2">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${
            isBlue ? 'bg-white p-0.5' : ''
          }`}
        >
          <img
            src="./logo-ecoimagen.png"
            alt="Logo de Ecoimagen Salud"
            width={40}
            height={40}
            className="h-full w-full object-contain"
          />
        </div>
        <div
          className={`min-w-0 border-l-2 pl-2 sm:pl-3 ${
            isBlue ? 'border-white/25' : 'border-[#cddceb]'
          }`}
        >
          <div className="flex items-center gap-2">
            <h1
              className={`font-display truncate text-[13px] font-extrabold tracking-tight sm:text-[15.5px] ${
                isBlue ? 'text-white' : 'text-[#0a3362]'
              }`}
            >
              {organizationName}
            </h1>
            <span
              className={`hidden rounded-full px-2 py-0.5 text-[10px] font-bold sm:inline-flex ${
                isBlue
                  ? 'bg-white/18 text-white'
                  : 'bg-[#dfecfa] text-[#0b5cab]'
              }`}
            >
              {visibleCount}/{totalCount} nodos
            </span>
          </div>
          <p
            className={`hidden truncate text-[10px] font-bold tracking-wide uppercase md:block ${
              isBlue ? 'text-sky-200' : 'text-[#0066ff]'
            }`}
          >
            {organizationSubtitle}
          </p>
        </div>
      </div>

      {/* Controles de presentación, tema, búsqueda y CUPS */}
      <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        {/* Botón Claro / Azul Ecoimagen */}
        <BrandThemeToggle theme={theme} onToggle={onToggleTheme} />

        {/* Buscador rápido */}
        <button
          type="button"
          onClick={onOpenSearch}
          className={`glass-panel flex h-9 w-9 cursor-pointer items-center justify-center gap-2 rounded-2xl text-xs font-semibold transition-colors sm:w-auto sm:px-3 ${
            isBlue
              ? 'text-white hover:bg-white/20'
              : 'text-[#0b2a4d] hover:bg-white'
          }`}
          title="Buscar ruta, servicio o código CUPS (Ctrl+K)"
          aria-label="Buscar ruta, servicio o código CUPS"
        >
          <Search
            className={`h-4 w-4 sm:h-3.5 sm:w-3.5 ${
              isBlue ? 'text-white' : 'text-[#0b5cab]'
            }`}
          />
          <span className="hidden sm:inline">Buscar ruta o CUPS</span>
          <kbd
            className={`font-mono-code hidden rounded-md px-1.5 py-0.5 text-[10px] font-bold lg:inline ${
              isBlue
                ? 'bg-white/18 text-white'
                : 'bg-[#dfecfa] text-[#0a3362]'
            }`}
          >
            Ctrl K
          </kbd>
        </button>

        {/* Tabla oficial CUPS */}
        <button
          type="button"
          onClick={onOpenCups}
          className={`glass-panel flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-2xl text-xs font-bold transition-colors sm:w-auto sm:px-3 ${
            isBlue
              ? 'text-white hover:bg-white hover:text-[#0a3362]'
              : 'text-[#0a3362] hover:bg-[#0a3362] hover:text-white'
          }`}
          title="Abrir tabla oficial de códigos CUPS (Resolución 2706 de 2025)"
          aria-label="Abrir tabla de códigos CUPS"
        >
          <BookOpen className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          <span className="hidden sm:inline">CUPS</span>
        </button>

        {/* Modo Enfoque vs Libre */}
        <div
          className="glass-panel hidden items-center rounded-2xl p-1 lg:flex"
          role="group"
          aria-label="Modo de despliegue de ramas"
        >
          <button
            type="button"
            onClick={() => onChangeBehavior('focus')}
            className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11.5px] font-bold transition-all ${
              behavior === 'focus'
                ? isBlue
                  ? 'bg-white text-[#0a3362] shadow-xs'
                  : 'bg-[#0a3362] text-white shadow-xs'
                : isBlue
                  ? 'text-blue-100 hover:text-white'
                  : 'text-slate-500 hover:text-[#0a3362]'
            }`}
            title="Modo Enfoque: mantiene activa solo la rama seleccionada"
          >
            <Focus className="h-3.5 w-3.5" />
            <span>Enfoque</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeBehavior('open')}
            className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11.5px] font-bold transition-all ${
              behavior === 'open'
                ? isBlue
                  ? 'bg-white text-[#0a3362] shadow-xs'
                  : 'bg-[#0a3362] text-white shadow-xs'
                : isBlue
                  ? 'text-blue-100 hover:text-white'
                  : 'text-slate-500 hover:text-[#0a3362]'
            }`}
            title="Modo Libre: despliega múltiples ramas a la vez"
          >
            <GitBranch className="h-3.5 w-3.5" />
            <span>Libre</span>
          </button>
        </div>

        {/* Orientación del flujo: Radial / Árbol / Vertical */}
        <button
          type="button"
          onClick={() =>
            onChangeOrientation(
              orientation === 'radial'
                ? 'horizontal'
                : orientation === 'horizontal'
                  ? 'vertical'
                  : 'radial',
            )
          }
          className={`glass-panel hidden h-9 cursor-pointer items-center gap-1.5 rounded-2xl px-2.5 text-xs font-bold transition-colors sm:flex ${
            isBlue
              ? 'text-white hover:bg-white/20'
              : 'text-[#0a3362] hover:bg-white'
          }`}
          title="Alternar vista: Radial (viñetas), Árbol horizontal o Árbol vertical"
          aria-label="Cambiar estilo de diagrama"
        >
          {orientation === 'radial' ? (
            <>
              <CircleDot
                className={`h-3.5 w-3.5 ${isBlue ? 'text-white' : 'text-[#0b5cab]'}`}
              />
              <span className="hidden xl:inline">Radial</span>
            </>
          ) : orientation === 'horizontal' ? (
            <>
              <ArrowLeftRight
                className={`h-3.5 w-3.5 ${isBlue ? 'text-white' : 'text-[#0b5cab]'}`}
              />
              <span className="hidden xl:inline">Árbol</span>
            </>
          ) : (
            <>
              <ArrowDownUp
                className={`h-3.5 w-3.5 ${isBlue ? 'text-white' : 'text-[#0b5cab]'}`}
              />
              <span className="hidden xl:inline">Vertical</span>
            </>
          )}
        </button>

        {/* Abrir nodo seleccionado en grande */}
        <button
          type="button"
          onClick={onOpenCurrentStage}
          className={`flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-2xl text-xs font-bold shadow-md transition-transform hover:scale-[1.03] sm:w-auto sm:px-3.5 ${
            isBlue
              ? 'bg-white text-[#0a3362] hover:bg-blue-50'
              : 'bg-gradient-to-r from-[#0a3362] to-[#0b5cab] text-white'
          }`}
          title="Expandir el cuadro seleccionado en grande"
          aria-label="Expandir información en grande"
        >
          <Maximize2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          <span className="hidden sm:inline">Expandir</span>
        </button>
      </div>
    </header>
  );
}
