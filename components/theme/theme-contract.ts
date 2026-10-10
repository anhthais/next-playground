export const themeModes = ['system', 'light', 'dark'] as const;
export const presetThemePalettes = ['indigo', 'emerald', 'amber', 'violet', 'cyan', 'rose', 'graphite'] as const;
export const themePalettes = [...presetThemePalettes, 'custom'] as const;

export type ThemeMode = (typeof themeModes)[number];
export type PresetThemePalette = (typeof presetThemePalettes)[number];
export type ThemePalette = (typeof themePalettes)[number];
export type ResolvedTheme = Exclude<ThemeMode, 'system'>;

export interface ThemeAccentColors {
  accent: string;
  foreground: '#000000' | '#ffffff';
}

export interface CustomThemeColors {
  dark: ThemeAccentColors;
  light: ThemeAccentColors;
  source: string;
}

export interface ThemePreferences {
  custom?: CustomThemeColors;
  mode: ThemeMode;
  palette: ThemePalette;
}

export const THEME_STORAGE_KEY = 'next-playground:theme-preferences';

export const defaultThemePreferences: ThemePreferences = {
  mode: 'system',
  palette: 'indigo',
};

const lightCanvas = '#f7f7f5';
const darkCanvas = '#101112';

interface RgbColor {
  blue: number;
  green: number;
  red: number;
}

function isThemeMode(value: unknown): value is ThemeMode {
  return typeof value === 'string' && themeModes.includes(value as ThemeMode);
}

function isThemePalette(value: unknown): value is ThemePalette {
  return typeof value === 'string' && themePalettes.includes(value as ThemePalette);
}

export function normalizeHexColor(value: string): string | null {
  const trimmed = value.trim();
  const shorthandMatch = /^#([\da-f]{3})$/i.exec(trimmed);
  const fullMatch = /^#([\da-f]{6})$/i.exec(trimmed);

  if (shorthandMatch?.[1]) {
    return `#${[...shorthandMatch[1]].map((channel) => channel.repeat(2)).join('')}`.toUpperCase();
  }

  return fullMatch ? `#${fullMatch[1]}`.toUpperCase() : null;
}

function hexToRgb(value: string): RgbColor | null {
  const normalized = normalizeHexColor(value);
  if (normalized === null) return null;

  return {
    red: Number.parseInt(normalized.slice(1, 3), 16),
    green: Number.parseInt(normalized.slice(3, 5), 16),
    blue: Number.parseInt(normalized.slice(5, 7), 16),
  };
}

function rgbToHex({ red, green, blue }: RgbColor): string {
  const toChannel = (value: number) =>
    Math.round(Math.min(255, Math.max(0, value)))
      .toString(16)
      .padStart(2, '0');

  return `#${toChannel(red)}${toChannel(green)}${toChannel(blue)}`.toUpperCase();
}

function blend(source: RgbColor, target: RgbColor, amount: number): RgbColor {
  return {
    red: source.red + (target.red - source.red) * amount,
    green: source.green + (target.green - source.green) * amount,
    blue: source.blue + (target.blue - source.blue) * amount,
  };
}

function relativeLuminance({ red, green, blue }: RgbColor): number {
  const channel = (value: number) => {
    const normalized = value / 255;

    return normalized <= 0.04045 ? normalized / 12.92 : Math.pow((normalized + 0.055) / 1.055, 2.4);
  };

  return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue);
}

function contrastRatio(first: RgbColor, second: RgbColor): number {
  const lighter = Math.max(relativeLuminance(first), relativeLuminance(second));
  const darker = Math.min(relativeLuminance(first), relativeLuminance(second));

  return (lighter + 0.05) / (darker + 0.05);
}

function deriveAccentForSurface(source: RgbColor, surface: RgbColor, target: RgbColor): ThemeAccentColors {
  let lower = 0;
  let upper = 1;

  for (let iteration = 0; iteration < 18; iteration += 1) {
    const midpoint = (lower + upper) / 2;
    const candidate = blend(source, target, midpoint);

    if (contrastRatio(candidate, surface) >= 3) {
      upper = midpoint;
    } else {
      lower = midpoint;
    }
  }

  const accent = blend(source, target, upper);
  const black = { red: 0, green: 0, blue: 0 };
  const white = { red: 255, green: 255, blue: 255 };

  return {
    accent: rgbToHex(accent),
    foreground: contrastRatio(accent, black) >= contrastRatio(accent, white) ? '#000000' : '#ffffff',
  };
}

function isAccentColors(value: unknown): value is ThemeAccentColors {
  return (
    typeof value === 'object' &&
    value !== null &&
    'accent' in value &&
    typeof value.accent === 'string' &&
    normalizeHexColor(value.accent) !== null &&
    'foreground' in value &&
    (value.foreground === '#000000' || value.foreground === '#ffffff')
  );
}

function isCustomThemeColors(value: unknown): value is CustomThemeColors {
  return (
    typeof value === 'object' &&
    value !== null &&
    'source' in value &&
    typeof value.source === 'string' &&
    normalizeHexColor(value.source) !== null &&
    'light' in value &&
    isAccentColors(value.light) &&
    'dark' in value &&
    isAccentColors(value.dark)
  );
}

export function createCustomThemeColors(source: string): CustomThemeColors | null {
  const normalized = normalizeHexColor(source);
  const sourceRgb = normalized === null ? null : hexToRgb(normalized);
  const lightSurface = hexToRgb(lightCanvas);
  const darkSurface = hexToRgb(darkCanvas);

  if (normalized === null || sourceRgb === null || lightSurface === null || darkSurface === null) return null;

  return {
    source: normalized,
    light: deriveAccentForSurface(sourceRgb, lightSurface, { red: 0, green: 0, blue: 0 }),
    dark: deriveAccentForSurface(sourceRgb, darkSurface, { red: 255, green: 255, blue: 255 }),
  };
}

export function parseThemePreferences(value: string | null): ThemePreferences {
  if (value === null) return defaultThemePreferences;

  try {
    const parsed: unknown = JSON.parse(value);

    if (typeof parsed !== 'object' || parsed === null) {
      return defaultThemePreferences;
    }

    const preference = parsed as Record<string, unknown>;

    if (!isThemeMode(preference.mode)) return defaultThemePreferences;

    if (preference.version === 1 && isThemePalette(preference.palette) && preference.palette !== 'custom') {
      return { mode: preference.mode, palette: preference.palette };
    }

    if (preference.version !== 2 || !isThemePalette(preference.palette)) {
      return defaultThemePreferences;
    }

    if (preference.palette === 'custom') {
      if (!isCustomThemeColors(preference.custom)) return defaultThemePreferences;

      return {
        mode: preference.mode,
        palette: 'custom',
        custom: {
          source: normalizeHexColor(preference.custom.source) ?? '#4F5BFF',
          light: {
            accent: normalizeHexColor(preference.custom.light.accent) ?? '#4F5BFF',
            foreground: preference.custom.light.foreground,
          },
          dark: {
            accent: normalizeHexColor(preference.custom.dark.accent) ?? '#4F5BFF',
            foreground: preference.custom.dark.foreground,
          },
        },
      };
    }

    return { mode: preference.mode, palette: preference.palette };
  } catch {
    return defaultThemePreferences;
  }
}

export function serializeThemePreferences(preferences: ThemePreferences): string {
  return JSON.stringify({ version: 2, ...preferences });
}

export function resolveTheme(mode: ThemeMode, systemPrefersDark: boolean): ResolvedTheme {
  if (mode === 'system') return systemPrefersDark ? 'dark' : 'light';

  return mode;
}
