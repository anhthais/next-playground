'use client';

import { useContext } from 'react';

import { type Appearance, appearances } from '@/components/theme/theme-contract';
import { ThemeContext } from '@/components/theme/theme-provider';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';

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
      className="m-0 inline-flex w-full justify-between rounded-[0.625rem] border bg-surface p-[0.1875rem]"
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
          className={cn(
            'min-h-11 min-w-0 flex-1 cursor-pointer rounded-md border-0 bg-transparent px-2 py-1.5 font-mono text-[0.625rem] font-semibold tracking-[0.06em] text-muted-foreground uppercase transition-[background-color,color,transform] duration-200 hover:-translate-y-px hover:text-foreground aria-pressed:bg-transparent aria-pressed:text-muted-foreground data-selected:bg-accent data-selected:text-accent-foreground data-selected:hover:bg-accent data-selected:hover:text-accent-foreground',
            theme.appearance === appearance &&
              'bg-accent text-accent-foreground hover:translate-y-0 hover:text-accent-foreground',
          )}
          id={appearance}
          key={appearance}
        >
          {labels[appearance]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
