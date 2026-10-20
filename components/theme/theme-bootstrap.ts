import { APPEARANCE_STORAGE_KEY } from './theme-contract';

// Runs before hydration so the first painted frame uses the persisted or OS-resolved theme.
export const themeBootstrapScript = `
(() => {
  const storageKey = '${APPEARANCE_STORAGE_KEY}';
  const valid = new Set(['system', 'light', 'dark']);
  let appearance = 'system';

  try {
    const stored = window.localStorage.getItem(storageKey);
    if (valid.has(stored)) appearance = stored;
    window.localStorage.setItem(storageKey, appearance);
  } catch {}

  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const resolved = appearance === 'system' ? (isDark ? 'dark' : 'light') : appearance;
  document.documentElement.dataset.theme = resolved;
})();
`;
