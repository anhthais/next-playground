'use client';

import { useContext } from 'react';

import { type Appearance, appearances } from '@/components/theme/theme-contract';
import { ThemeContext } from '@/components/theme/theme-provider';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

const labels: Record<Appearance, string> = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
};

export function AppearanceSwitcher() {
  const theme = useContext(ThemeContext);

  if (theme === null) {
    return null;
  }

  return (
    <ToggleGroup
      aria-label="Appearance"
      className="appearance-switcher"
      selectedKeys={new Set([theme.appearance])}
      onSelectionChange={(keys) => {
        const [value] = [...keys];
        if (typeof value === 'string') {
          theme.setAppearance(value as Appearance);
        }
      }}
      variant="outline"
      spacing={1}
    >
      {appearances.map((appearance) => (
        <ToggleGroupItem
          aria-label={labels[appearance]}
          aria-pressed={theme.appearance === appearance}
          className={theme.appearance === appearance ? 'is-selected' : undefined}
          id={appearance}
          key={appearance}
        >
          {labels[appearance]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
