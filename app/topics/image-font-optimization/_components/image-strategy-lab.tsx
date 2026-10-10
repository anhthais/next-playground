'use client';

import { useState } from 'react';
import { InteractiveNotebook } from '@/components/ui/interactive-notebook';
import { imageStrategies } from '../_lib/content';
import type { ImageStrategy } from '../_lib/types';

export function ImageStrategyLab() {
  const [selectedId, setSelectedId] = useState<ImageStrategy['id']>(imageStrategies[0].id);
  const selected = imageStrategies.find((strategy) => strategy.id === selectedId) ?? imageStrategies[0];

  return (
    <InteractiveNotebook
      description="Toggle the mental model you need. fill is not responsive by magic: its parent must establish a positioned box."
      heading="Geometry is performance."
      id="image-strategy-lab-heading"
      label="Strategy notebook"
    >
      <div className="min-w-0">
        <div
          aria-label="Image sizing strategies"
          className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-workbench-subtle p-1"
          role="tablist"
        >
          {imageStrategies.map((strategy) => (
            <button
              aria-controls="image-strategy-panel"
              aria-selected={selectedId === strategy.id}
              className={`rounded-lg px-3 py-2 text-sm ${
                selectedId === strategy.id
                  ? 'bg-accent font-bold text-accent-foreground'
                  : 'text-workbench-muted hover:text-workbench-ink'
              }`}
              id={`image-strategy-${strategy.id}`}
              key={strategy.id}
              onClick={() => setSelectedId(strategy.id)}
              role="tab"
              type="button"
            >
              {strategy.label}
            </button>
          ))}
        </div>

        <div
          aria-labelledby={`image-strategy-${selected.id}`}
          className="mt-5 grid gap-4 border-l-2 border-accent py-4 pl-5"
          id="image-strategy-panel"
          role="tabpanel"
        >
          <b>{selected.label}</b>
          <span className="text-workbench-muted">{selected.description}</span>
          <code className="font-mono text-[11px] text-accent">{selected.implementation}</code>
          <dl className="grid gap-3 border-t border-workbench-line pt-4 font-mono text-[10px] text-workbench-faint sm:grid-cols-2">
            <div>
              <dt>Geometry</dt>
              <dd className="mt-1 text-workbench-ink">{selected.geometry}</dd>
            </div>
            <div>
              <dt>Failure mode</dt>
              <dd className="mt-1 text-workbench-ink">{selected.risk}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt>Browser decision</dt>
              <dd className="mt-1 text-accent">{selected.browserDecision}</dd>
            </div>
          </dl>
        </div>
      </div>
    </InteractiveNotebook>
  );
}
