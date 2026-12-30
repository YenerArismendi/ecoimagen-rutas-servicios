import { Moon, Sun } from 'lucide-react';
import type { BrandTheme } from '../hooks/useBrandTheme';

interface BrandThemeToggleProps {
  readonly theme: BrandTheme;
  readonly onToggle: () => void;
  readonly showLabel?: boolean;
}

/**
 * Botón conmutador entre modo Claro (blanco/azul) y modo Azul Ecoimagen (azul/blanco).
 */
export function BrandThemeToggle({
  theme,
  onToggle,
  showLabel = true,
}: BrandThemeToggleProps) {
  const isBlue = theme === 'blue';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isBlue}
      title={
        isBlue
          ? 'Cambiar a modo claro (fondo blanco)'
          : 'Cambiar a modo azul Ecoimagen (fondo azul del logo)'
      }
      aria-label={
        isBlue ? 'Cambiar a modo claro' : 'Cambiar a modo azul Ecoimagen'
      }
      className={`flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-2.5 text-xs font-bold transition-all duration-300 ${
        isBlue
          ? 'border border-white/30 bg-white text-[#0a3362] shadow-md hover:bg-blue-50'
          : 'glass-panel text-[#0a3362] hover:bg-[#0b5cab] hover:text-white'
      }`}
    >
      {isBlue ? (
        <>
          <Sun className="h-4 w-4 text-[#0b5cab]" />
          {showLabel && <span className="hidden sm:inline">Claro</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[#0b5cab]" />
          {showLabel && <span className="hidden sm:inline">Azul</span>}
        </>
      )}
    </button>
  );
}

