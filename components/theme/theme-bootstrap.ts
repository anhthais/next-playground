import { defaultThemePreferences, THEME_STORAGE_KEY, themeModes, themePalettes } from './theme-contract';

export const themeBootstrapScript = `(() => {
  const storageKey = ${JSON.stringify(THEME_STORAGE_KEY)};
  const fallback = ${JSON.stringify(defaultThemePreferences)};
  const modes = ${JSON.stringify(themeModes)};
  const palettes = ${JSON.stringify(themePalettes)};

  function isHex(value) {
    return typeof value === 'string' && /^#[\\da-f]{6}$/i.test(value);
  }

  function isAccentColors(value) {
    return value && typeof value === 'object' && isHex(value.accent) && (value.foreground === '#000000' || value.foreground === '#ffffff');
  }

  function readPreferences(value) {
    if (value === null) return fallback;

    try {
      const parsed = JSON.parse(value);

      if (
        !parsed ||
        typeof parsed !== 'object' ||
        !modes.includes(parsed.mode) ||
        !palettes.includes(parsed.palette)
      ) {
        return fallback;
      }

      if (parsed.version === 1 && parsed.palette !== 'custom') {
        return { mode: parsed.mode, palette: parsed.palette };
      }

      if (parsed.version !== 2) return fallback;

      if (parsed.palette === 'custom') {
        if (!parsed.custom || !isHex(parsed.custom.source) || !isAccentColors(parsed.custom.light) || !isAccentColors(parsed.custom.dark)) {
          return fallback;
        }

        return { mode: parsed.mode, palette: 'custom', custom: parsed.custom };
      }

      return { mode: parsed.mode, palette: parsed.palette };
    } catch {
      return fallback;
    }
  }

  let preferences = fallback;

  try {
    preferences = readPreferences(window.localStorage.getItem(storageKey));
  } catch {}

  const resolvedTheme =
    preferences.mode === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : preferences.mode;
  const root = document.documentElement;

  root.dataset.theme = resolvedTheme;
  root.dataset.themeMode = preferences.mode;
  root.dataset.palette = preferences.palette;
  root.style.colorScheme = resolvedTheme;

  if (preferences.palette === 'custom' && preferences.custom) {
    const colors = preferences.custom[resolvedTheme];
    root.style.setProperty('--accent', colors.accent);
    root.style.setProperty('--accent-foreground', colors.foreground);
    root.style.setProperty('--accent-soft', 'color-mix(in srgb, ' + colors.accent + ' 14%, var(--canvas))');
  }
})();`;
