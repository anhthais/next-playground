'use client';

import { createContext, type ReactNode, useCallback, useMemo, useSyncExternalStore } from 'react';

import {
  type Appearance,
  APPEARANCE_STORAGE_KEY,
  readStoredAppearance,
  resolveAppearance,
  type ResolvedAppearance,
} from './theme-contract';

interface ThemeContextValue {
  appearance: Appearance;
  resolvedAppearance: ResolvedAppearance;
  setAppearance: (appearance: Appearance) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

const appearanceChangeEvent = 'northstar:appearance-change';
const serverSnapshot = 'system|light';

function prefersDarkAppearance(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function readAppearance(): Appearance {
  try {
    return readStoredAppearance(window.localStorage.getItem(APPEARANCE_STORAGE_KEY));
  } catch {
    return 'system';
  }
}

function getSnapshot(): string {
  const appearance = readAppearance();
  const resolved = resolveAppearance(appearance, prefersDarkAppearance());

  return `${appearance}|${resolved}`;
}

function applyDocumentAppearance(appearance: Appearance) {
  document.documentElement.dataset.theme = resolveAppearance(appearance, prefersDarkAppearance());
}

function persistAppearance(appearance: Appearance) {
  try {
    window.localStorage.setItem(APPEARANCE_STORAGE_KEY, appearance);
  } catch {}
}

function subscribe(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const synchronizeAppearance = () => {
    const appearance = readAppearance();
    applyDocumentAppearance(appearance);
    try {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, appearance);
    } catch {}
    onStoreChange();
  };

  window.addEventListener(appearanceChangeEvent, synchronizeAppearance);
  window.addEventListener('storage', synchronizeAppearance);
  mediaQuery.addEventListener('change', synchronizeAppearance);

  return () => {
    window.removeEventListener(appearanceChangeEvent, synchronizeAppearance);
    window.removeEventListener('storage', synchronizeAppearance);
    mediaQuery.removeEventListener('change', synchronizeAppearance);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);
  const [appearance, resolvedAppearance] = snapshot.split('|') as [Appearance, ResolvedAppearance];

  const setAppearance = useCallback((nextAppearance: Appearance) => {
    persistAppearance(nextAppearance);
    applyDocumentAppearance(nextAppearance);
    window.dispatchEvent(new Event(appearanceChangeEvent));
  }, []);

  const value = useMemo(
    () => ({ appearance, resolvedAppearance, setAppearance }),
    [appearance, resolvedAppearance, setAppearance],
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}
