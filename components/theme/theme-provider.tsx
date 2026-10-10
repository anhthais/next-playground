'use client';

import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import {
  createCustomThemeColors,
  defaultThemePreferences,
  parseThemePreferences,
  resolveTheme,
  serializeThemePreferences,
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemeMode,
  type ThemePalette,
  type ThemePreferences,
} from './theme-contract';

interface ThemeContextValue {
  mode: ThemeMode;
  palette: ThemePalette;
  customAccent: string | null;
  resolvedTheme: ResolvedTheme;
  resetCustomAccent: () => void;
  setCustomAccent: (color: string) => boolean;
  setMode: (mode: ThemeMode) => void;
  setPalette: (palette: ThemePalette) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyDocumentTheme(preferences: ThemePreferences, systemPrefersDark: boolean): ResolvedTheme {
  const resolvedTheme = resolveTheme(preferences.mode, systemPrefersDark);
  const root = document.documentElement;

  root.dataset.theme = resolvedTheme;
  root.dataset.themeMode = preferences.mode;
  root.dataset.palette = preferences.palette;
  root.style.colorScheme = resolvedTheme;

  if (preferences.palette === 'custom' && preferences.custom) {
    const colors = preferences.custom[resolvedTheme];

    root.style.setProperty('--accent', colors.accent);
    root.style.setProperty('--accent-foreground', colors.foreground);
    root.style.setProperty('--accent-soft', `color-mix(in srgb, ${colors.accent} 14%, var(--canvas))`);
  } else {
    root.style.removeProperty('--accent');
    root.style.removeProperty('--accent-foreground');
    root.style.removeProperty('--accent-soft');
  }

  return resolvedTheme;
}

function readStoredThemePreferences(): ThemePreferences {
  if (typeof window === 'undefined') return defaultThemePreferences;

  try {
    return parseThemePreferences(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return defaultThemePreferences;
  }
}

function readSystemPreference(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [preferences, setPreferences] = useState<ThemePreferences>(readStoredThemePreferences);
  const [systemPrefersDark, setSystemPrefersDark] = useState(readSystemPreference);
  const resolvedTheme = resolveTheme(preferences.mode, systemPrefersDark);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    if (preferences.mode !== 'system') return;

    const updateSystemPreference = () => setSystemPrefersDark(mediaQuery.matches);

    mediaQuery.addEventListener('change', updateSystemPreference);

    return () => mediaQuery.removeEventListener('change', updateSystemPreference);
  }, [preferences.mode]);

  useEffect(() => {
    applyDocumentTheme(preferences, systemPrefersDark);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, serializeThemePreferences(preferences));
    } catch {}
  }, [preferences, systemPrefersDark]);

  const setMode = useCallback((mode: ThemeMode) => {
    setPreferences((current) => ({ ...current, mode }));
  }, []);

  const setPalette = useCallback((palette: ThemePalette) => {
    setPreferences((current) => {
      if (palette !== 'custom') return { ...current, palette };

      const custom = current.custom ?? createCustomThemeColors('#4F5BFF');

      return custom ? { ...current, custom, palette } : current;
    });
  }, []);

  const setCustomAccent = useCallback((color: string) => {
    const custom = createCustomThemeColors(color);
    if (custom === null) return false;

    setPreferences((current) => ({ ...current, custom, palette: 'custom' }));

    return true;
  }, []);

  const resetCustomAccent = useCallback(() => {
    setPreferences((current) => ({ ...current, custom: undefined, palette: 'indigo' }));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        mode: preferences.mode,
        palette: preferences.palette,
        customAccent: preferences.custom?.source ?? null,
        resolvedTheme,
        resetCustomAccent,
        setCustomAccent,
        setMode,
        setPalette,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error('useTheme must be used within ThemeProvider.');
  }

  return context;
}
