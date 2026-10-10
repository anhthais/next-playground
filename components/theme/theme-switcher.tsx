'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  presetThemePalettes,
  themeModes,
  type PresetThemePalette,
  type ThemeMode,
  type ThemePalette,
} from './theme-contract';
import { useTheme } from './theme-provider';

const modeLabels: Record<ThemeMode, string> = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
};

const paletteDetails: Record<PresetThemePalette, { color: string; description: string }> = {
  indigo: { color: '#4F5BFF', description: 'Precision editorial' },
  emerald: { color: '#087F5B', description: 'Performance' },
  amber: { color: '#9A5900', description: 'Delivery' },
  violet: { color: '#7359D9', description: 'Learning' },
  cyan: { color: '#087E8B', description: 'Streaming' },
  rose: { color: '#B4235A', description: 'Recovery' },
  graphite: { color: '#4E5A66', description: 'Neutral' },
};

export function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { customAccent, mode, palette, resolvedTheme, resetCustomAccent, setCustomAccent, setMode, setPalette } =
    useTheme();
  const [hexValue, setHexValue] = useState(customAccent ?? '#4F5BFF');

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      setIsOpen(false);
      triggerRef.current?.focus();
    };
    const closeOnPointerDown = (event: PointerEvent) => {
      if (containerRef.current?.contains(event.target as Node)) return;

      setIsOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('pointerdown', closeOnPointerDown);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('pointerdown', closeOnPointerDown);
    };
  }, [customAccent, isOpen]);

  function selectMode(nextMode: ThemeMode) {
    setMode(nextMode);
    setAnnouncement(`Appearance set to ${modeLabels[nextMode]}.`);
  }

  function toggleSettings() {
    if (!isOpen) {
      setHexValue(customAccent ?? '#4F5BFF');
    }

    setIsOpen((current) => !current);
  }

  function selectPalette(nextPalette: ThemePalette) {
    setPalette(nextPalette);
    setAnnouncement(`Palette set to ${nextPalette}.`);
  }

  function applyCustomColor(value: string) {
    setHexValue(value);

    if (!setCustomAccent(value)) return;

    setAnnouncement(`Custom accent set to ${value.toUpperCase()}.`);
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        aria-controls={panelId}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="flex items-center gap-2 rounded-md px-2 py-1.5 text-ink transition-[background-color,color,transform] duration-200 hover:bg-surface-subtle active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
        onClick={toggleSettings}
        ref={triggerRef}
        type="button"
      >
        <span
          aria-hidden="true"
          className="size-3 rounded-full border border-line"
          style={{ backgroundColor: 'var(--accent)' }}
        />
        <span className="hidden sm:inline">Theme</span>
      </button>

      {isOpen ? (
        <section
          aria-label="Theme settings"
          className="absolute right-0 z-30 mt-3 max-h-[min(38rem,calc(100vh-5rem))] w-[min(24rem,calc(100vw-2.5rem))] overflow-y-auto rounded-2xl border border-line bg-surface p-3 text-left shadow-[0_18px_48px_rgba(11,13,14,0.18)]"
          id={panelId}
          role="dialog"
        >
          <div className="rounded-xl border border-line bg-surface-subtle p-3">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Theme studio</p>
                <p className="mt-1 text-sm font-semibold">Tune the working surface.</p>
              </div>
              <span className="rounded-full border border-line bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                {resolvedTheme}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted">
              <span aria-hidden="true" className="size-4 rounded-full bg-accent" />
              <span className="capitalize">{palette === 'custom' ? 'Custom accent' : palette}</span>
            </div>
          </div>

          <div className="mt-5">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Appearance</p>
            <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Appearance preference">
              {themeModes.map((option) => (
                <button
                  aria-pressed={mode === option}
                  className="rounded-lg border border-line px-3 py-2 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-200 hover:border-line-strong active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground motion-reduce:transition-none"
                  key={option}
                  onClick={() => selectMode(option)}
                  type="button"
                >
                  {modeLabels[option]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-line pt-5">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-faint">Curated palettes</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2" role="group" aria-label="Accent palette">
              {presetThemePalettes.map((option) => {
                const detail = paletteDetails[option];

                return (
                  <button
                    aria-pressed={palette === option}
                    className="group flex items-center gap-2.5 rounded-xl border border-line p-2.5 text-left transition-[background-color,border-color,transform] duration-200 hover:border-line-strong active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft motion-reduce:transition-none"
                    key={option}
                    onClick={() => selectPalette(option)}
                    type="button"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-7 shrink-0 place-items-center rounded-lg border border-black/10"
                      style={{ backgroundColor: detail.color }}
                    >
                      <span className="size-2 rounded-full bg-white/90" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold capitalize">{option}</span>
                      <span className="mt-0.5 block text-[11px] leading-4 text-muted">{detail.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t border-line pt-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-faint">
                  Custom accent
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Contrast is adjusted automatically for each appearance.
                </p>
              </div>
              {palette === 'custom' ? (
                <button
                  className="text-xs font-semibold text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  onClick={() => {
                    resetCustomAccent();
                    setHexValue('#4F5BFF');
                    setAnnouncement('Custom accent reset to Indigo.');
                  }}
                  type="button"
                >
                  Reset
                </button>
              ) : null}
            </div>
            <div className="mt-3 grid grid-cols-[auto_1fr] gap-3">
              <input
                aria-label="Custom accent color"
                className="size-11 cursor-pointer rounded-lg border border-line bg-surface p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                onChange={(event) => applyCustomColor(event.target.value)}
                type="color"
                value={hexValue}
              />
              <label className="grid gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                Hex value
                <input
                  className="rounded-lg border border-line bg-surface px-3 py-2 font-mono text-sm normal-case tracking-normal text-ink outline-none transition-colors focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-accent"
                  onBlur={() => applyCustomColor(hexValue)}
                  onChange={(event) => setHexValue(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') applyCustomColor(hexValue);
                  }}
                  value={hexValue}
                />
              </label>
            </div>
          </div>
        </section>
      ) : null}

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
