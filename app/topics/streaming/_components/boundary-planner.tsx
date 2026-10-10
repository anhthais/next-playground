'use client';

import { useState } from 'react';
import { InteractiveNotebook } from '@/components/ui/interactive-notebook';
import { plannerRegions } from '../_lib/content';
import type { PlannerMode, PlannerRegion } from '../_lib/types';

const modeLabels: Record<PlannerMode, string> = {
  block: 'Block',
  stream: 'Stream',
  error: 'Error',
};

const modeDescriptions: Record<PlannerMode, string> = {
  block: 'Blocking shell',
  stream: 'Streaming after shell',
  error: 'Isolated error',
};

function formatTiming(milliseconds: number) {
  return `${milliseconds}ms`;
}

export function BoundaryPlanner() {
  const [modes, setModes] = useState<Record<PlannerRegion['id'], PlannerMode>>({
    navigation: 'block',
    primary: 'block',
    activity: 'stream',
  });

  const blockingRegions = plannerRegions.filter((region) => modes[region.id] === 'block');
  const shellTiming = Math.max(0, ...blockingRegions.map((region) => region.duration));
  const streamingRegions = plannerRegions.filter((region) => modes[region.id] === 'stream');
  const streamSummary = streamingRegions
    .map((region) => `${region.label.toLowerCase()} streams at ${formatTiming(Math.max(shellTiming, region.duration))}`)
    .join(' · ');
  const errorSummary = plannerRegions
    .filter((region) => modes[region.id] === 'error')
    .map((region) => `${region.label.toLowerCase()} recovers independently`)
    .join(' · ');
  const summaryParts = [`Shell usable at ${formatTiming(shellTiming)}`, streamSummary, errorSummary].filter(Boolean);

  return (
    <InteractiveNotebook
      description="Choose how each region meets the request. This is a deterministic boundary-planning model, not a simulation of server network chunks."
      heading="Plan the first useful screen."
      id="boundary-planner-heading"
      label="Boundary planner"
    >
      <div className="grid min-w-0 gap-6">
        <p
          aria-live="polite"
          className="rounded-xl border border-accent/45 bg-accent/10 px-4 py-3 font-mono text-xs leading-5 text-accent"
        >
          {summaryParts.join(' · ')}
        </p>

        <ol className="grid min-w-0 gap-3" aria-label="Streaming boundary timeline">
          {plannerRegions.map((region) => {
            const mode = modes[region.id];
            const revealTiming = Math.max(shellTiming, region.duration);
            const timing =
              mode === 'block'
                ? `Needed by ${formatTiming(shellTiming)}`
                : mode === 'stream'
                  ? `Reveals at ${formatTiming(revealTiming)}`
                  : `Recovery remains available at ${formatTiming(region.duration)}`;

            return (
              <li
                className="grid min-w-0 gap-5 rounded-xl border border-workbench-line bg-workbench-surface p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
                key={region.id}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h4 className="font-semibold text-workbench-ink">{region.label}</h4>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                      {modeDescriptions[mode]}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-workbench-muted">{region.description}</p>
                  <p className="mt-3 font-mono text-[11px] text-workbench-faint">{timing}</p>
                </div>

                <div aria-label={`${region.label} boundary mode`} className="flex flex-wrap gap-2" role="group">
                  {(Object.keys(modeLabels) as PlannerMode[]).map((nextMode) => {
                    const isSelected = mode === nextMode;

                    return (
                      <button
                        aria-pressed={isSelected}
                        className={`rounded-lg border px-3 py-2 font-mono text-[11px] transition-[opacity,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${
                          isSelected
                            ? 'border-accent bg-accent text-accent-foreground'
                            : 'border-workbench-line text-workbench-muted hover:border-line-strong hover:text-workbench-ink'
                        }`}
                        key={nextMode}
                        onClick={() =>
                          setModes((current) => ({
                            ...current,
                            [region.id]: nextMode,
                          }))
                        }
                        type="button"
                      >
                        {modeLabels[nextMode]}
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>

        <p className="text-sm leading-6 text-workbench-muted">
          An isolated activity error preserves the navigation and primary content rows. Put slow, deferrable work behind
          the smallest useful boundary.
        </p>
      </div>
    </InteractiveNotebook>
  );
}
