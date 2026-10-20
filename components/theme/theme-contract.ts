export const appearances = ['system', 'light', 'dark'] as const;

export type Appearance = (typeof appearances)[number];
export type ResolvedAppearance = Exclude<Appearance, 'system'>;

export const APPEARANCE_STORAGE_KEY = 'northstar:appearance';
export const APPEARANCE_COOKIE_NAME = 'northstar_appearance';
export const defaultAppearance: Appearance = 'system';

export function isAppearance(value: unknown): value is Appearance {
  return typeof value === 'string' && appearances.includes(value as Appearance);
}

export function readStoredAppearance(value: string | null): Appearance {
  return isAppearance(value) ? value : defaultAppearance;
}

export function resolveAppearance(
  appearance: Appearance,
  prefersDark: boolean,
): ResolvedAppearance {
  if (appearance === 'system') {
    return prefersDark ? 'dark' : 'light';
  }

  return appearance;
}
