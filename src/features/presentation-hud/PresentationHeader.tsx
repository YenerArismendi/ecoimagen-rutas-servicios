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

interface PresentationHeaderProps {
  readonly organizationName: string;
  readonly organizationSubtitle: string;
  readonly visibleCount: number;
  readonly totalCount: number;
  readonly behavior: ExpansionBehavior;
  readonly orientation: FlowOrientation;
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
  onOpenSearch,
  onOpenCups,
  onOpenCurrentStage,
  onChangeBehavior,
  onChangeOrientation,
}: PresentationHeaderProps) {
  return (
    <header className="pointer-events-none fixed top-2.5 right-3 left-3 z-30 flex items-center justify-between gap-2 sm:top-3 sm:right-4 sm:left-4 sm:gap-3">
      {/* Identidad Oficial Ecoimagen Salud */}
      <div className="glass-panel-strong pointer-events-auto flex min-w-0 items-center gap-2 rounded-2xl px-2.5 py-1.5 sm:gap-3 sm:px-3.5 sm:py-2">
        <img
          src="./logo-ecoimagen.png"
          alt="Logo de Ecoimagen Salud"
          width={40}
          height={40}
          className="h-8 w-8 shrink-0 rounded-lg object-contain sm:h-10 sm:w-10"
        />
        <div className="min-w-0 border-l-2 border-[#cddceb] pl-2 sm:pl-3">
          <div className="flex items-center gap-2">
            <h1 className="font-display truncate text-[13px] font-extrabold tracking-tight text-[#0a3362] sm:text-[15.5px]">
              {organizationName}
            </h1>
            <span className="hidden rounded-full bg-[#dfecfa] px-2 py-0.5 text-[10px] font-bold text-[#0b5cab] sm:inline-flex">
              {visibleCount}/{totalCount} nodos
            </span>
          </div>
          <p className="hidden truncate text-[10px] font-bold tracking-wide text-[#0066ff] uppercase md:block">
            {organizationSubtitle}
          </p>
        </div>
      </div>

      {/* Controles de presentación, búsqueda y CUPS */}
      <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        {/* Buscador rápido */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="glass-panel flex h-9 w-9 cursor-pointer items-center justify-center gap-2 rounded-2xl text-xs font-semibold text-[#0b2a4d] transition-colors hover:bg-white sm:w-auto sm:px-3"
          title="Buscar ruta, servicio o código CUPS (Ctrl+K)"
          aria-label="Buscar ruta, servicio o código CUPS"
        >
          <Search className="h-4 w-4 text-[#0b5cab] sm:h-3.5 sm:w-3.5" />
          <span className="hidden sm:inline">Buscar ruta o CUPS</span>
          <kbd className="font-mono-code hidden rounded-md bg-[#dfecfa] px-1.5 py-0.5 text-[10px] font-bold text-[#0a3362] lg:inline">
            Ctrl K
          </kbd>
        </button>

        {/* Tabla oficial CUPS */}
        <button
          type="button"
          onClick={onOpenCups}
          className="glass-panel flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-2xl text-xs font-bold text-[#0a3362] transition-colors hover:bg-[#0a3362] hover:text-white sm:w-auto sm:px-3"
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
                ? 'bg-[#0a3362] text-white shadow-xs'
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
                ? 'bg-[#0a3362] text-white shadow-xs'
                : 'text-slate-500 hover:text-[#0a3362]'
            }`}
            title="Modo Libre: despliega múltiples ramas a la vez"
          >
            <GitBranch className="h-3.5 w-3.5" />
            <span>Libre</span>
          </button>
        </div>

        {/* Orientación del flujo: Radial (viñetas) / Horizontal / Vertical */}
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
          className="glass-panel hidden h-9 cursor-pointer items-center gap-1.5 rounded-2xl px-2.5 text-xs font-bold text-[#0a3362] transition-colors hover:bg-white sm:flex"
          title="Alternar vista: Radial (viñetas), Árbol horizontal o Árbol vertical"
          aria-label="Cambiar estilo de diagrama"
        >
          {orientation === 'radial' ? (
            <>
              <CircleDot className="h-3.5 w-3.5 text-[#0b5cab]" />
              <span className="hidden xl:inline">Radial</span>
            </>
          ) : orientation === 'horizontal' ? (
            <>
              <ArrowLeftRight className="h-3.5 w-3.5 text-[#0b5cab]" />
              <span className="hidden xl:inline">Árbol</span>
            </>
          ) : (
            <>
              <ArrowDownUp className="h-3.5 w-3.5 text-[#0b5cab]" />
              <span className="hidden xl:inline">Vertical</span>
            </>
          )}
        </button>

        {/* Abrir nodo seleccionado en grande */}
        <button
          type="button"
          onClick={onOpenCurrentStage}
          className="flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#0a3362] to-[#0b5cab] text-xs font-bold text-white shadow-md transition-transform hover:scale-[1.03] sm:w-auto sm:px-3.5"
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
