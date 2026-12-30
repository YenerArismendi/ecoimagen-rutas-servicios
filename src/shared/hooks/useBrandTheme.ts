import { useCallback, useEffect, useState } from 'react';

export type BrandTheme = 'light' | 'blue';

const STORAGE_KEY = 'ecoimagen-brand-theme';

export function useBrandTheme() {
  const [theme, setTheme] = useState<BrandTheme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'blue' ? 'blue' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignorar si storage no está disponible
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'blue' : 'light'));
  }, []);

  return {
    theme,
    isBlueTheme: theme === 'blue',
    toggleTheme,
  };
}

