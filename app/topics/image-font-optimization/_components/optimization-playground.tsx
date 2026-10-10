'use client';

import Image from 'next/image';
import { useState } from 'react';
import { InteractiveNotebook } from '@/components/ui/interactive-notebook';
import { performanceImages } from '../_lib/images';

type ImageMode = 'responsive' | 'fixed';
type FontMode = 'geist' | 'fallback';

export function OptimizationPlayground() {
  const [imageMode, setImageMode] = useState<ImageMode>('responsive');
  const [preload, setPreload] = useState(true);
  const [fontMode, setFontMode] = useState<FontMode>('geist');

  const imageSizes = imageMode === 'responsive' ? '(max-width: 768px) 100vw, 60vw' : '1200px';

  return (
    <InteractiveNotebook
      description="Toggle delivery intent and compare the generated layout. Inspect the rendered image in DevTools, then switch the font to feel metric drift."
      heading="Change the browser contract."
      id="optimization-playground-heading"
      label="Runnable image + font lab"
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl bg-workbench-surface p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">Image delivery</p>
              <h3 className="mt-2 text-xl font-semibold">Size the slot, not the viewport.</h3>
            </div>
            <span className="font-mono text-[10px] text-workbench-faint">next/image</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-workbench-subtle p-1">
            {(['responsive', 'fixed'] as const).map((option) => (
              <button
                className={`rounded-lg px-3 py-2 text-sm capitalize transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none ${
                  imageMode === option
                    ? 'bg-accent font-semibold text-accent-foreground'
                    : 'text-workbench-muted hover:text-workbench-ink'
                }`}
                key={option}
                onClick={() => setImageMode(option)}
                type="button"
              >
                {option} candidate
              </button>
            ))}
          </div>

          <label className="mt-4 flex items-center gap-3 text-sm text-workbench-muted">
            <input
              checked={preload}
              className="size-4 accent-[var(--accent)]"
              onChange={(event) => setPreload(event.target.checked)}
              type="checkbox"
            />
            Preload the likely LCP image
          </label>

          <div className="relative mt-5 aspect-[1.7] overflow-hidden rounded-lg bg-workbench-subtle">
            <Image
              alt={performanceImages.hero.alt}
              className="object-cover"
              fill
              preload={preload}
              sizes={imageSizes}
              src={performanceImages.hero.src}
            />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 font-mono text-[10px] text-workbench-faint">
            <div>
              <dt>sizes</dt>
              <dd className="mt-1 text-accent">{imageSizes}</dd>
            </div>
            <div>
              <dt>priority intent</dt>
              <dd className="mt-1 text-accent">{preload ? 'preload' : 'defer'}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl bg-workbench-surface p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">Font metrics</p>
              <h3 className="mt-2 text-xl font-semibold">A fallback is part of the layout.</h3>
            </div>
            <span className="font-mono text-[10px] text-workbench-faint">next/font</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-workbench-subtle p-1">
            {(['geist', 'fallback'] as const).map((option) => (
              <button
                className={`rounded-lg px-3 py-2 text-sm capitalize transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none ${
                  fontMode === option
                    ? 'bg-accent font-semibold text-accent-foreground'
                    : 'text-workbench-muted hover:text-workbench-ink'
                }`}
                key={option}
                onClick={() => setFontMode(option)}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>

          <div
            className="mt-5 rounded-lg border border-workbench-line bg-workbench-subtle p-5"
            style={{
              fontFamily: fontMode === 'geist' ? 'var(--font-geist-sans)' : 'Arial, sans-serif',
            }}
          >
            <p className="text-3xl font-semibold leading-tight tracking-[-0.05em]">The same copy, different metrics.</p>
            <p className="mt-4 text-sm leading-6 text-workbench-muted">
              Compare line wrapping, x-height, and perceived density before the web font arrives.
            </p>
          </div>
          <p className="mt-4 font-mono text-[11px] leading-5 text-accent">
            {fontMode === 'geist' ? 'self-hosted · stable metrics' : 'system fallback · possible reflow'}
          </p>
        </div>
      </div>
    </InteractiveNotebook>
  );
}
