'use client';

import { useState } from 'react';
import { InteractiveNotebook } from '@/components/ui/interactive-notebook';
import type { MutationMode, MutationOutcome } from '../_lib/types';

const outcomes: readonly MutationOutcome[] = ['success', 'validation', 'conflict', 'transient-error'];
const modes: readonly MutationMode[] = ['confirmed', 'optimistic'];

function outcomeMessage(outcome: MutationOutcome) {
  if (outcome === 'success') return 'Server accepted the write. Invalidate the resource contract now.';
  if (outcome === 'validation')
    return 'Input was rejected before the write. Keep the user’s draft and describe the correction.';
  if (outcome === 'conflict')
    return 'A newer version exists. Restore the confirmed view and offer a refresh or merge path.';
  return 'The transport failed after intent was expressed. Keep a safe retry path with the same idempotency key.';
}

export function MutationTimelineLab() {
  const [mode, setMode] = useState<MutationMode>('optimistic');
  const [outcome, setOutcome] = useState<MutationOutcome>('success');
  const [hasRun, setHasRun] = useState(false);
  const optimisticFailure = mode === 'optimistic' && outcome !== 'success';
  const state = !hasRun
    ? 'Ready to mutate'
    : outcome === 'success'
      ? 'Confirmed server state'
      : optimisticFailure
        ? 'Rolled back to confirmed state'
        : 'Confirmed state unchanged';

  return (
    <InteractiveNotebook
      description="Choose how UI reacts before the server confirms a write, then inspect the recovery contract for deterministic outcomes."
      heading="Make recovery visible."
      id="mutation-timeline-lab"
      label="Mutation timeline lab"
    >
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-5">
          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.12em] text-workbench-faint">
              Delivery mode
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {modes.map((value) => (
                <button
                  aria-pressed={mode === value}
                  className="rounded-lg border border-workbench-line px-3 py-2 text-sm capitalize focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
                  key={value}
                  onClick={() => setMode(value)}
                  type="button"
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.12em] text-workbench-faint">
              Server outcome
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {outcomes.map((value) => (
                <button
                  aria-pressed={outcome === value}
                  className="rounded-lg border border-workbench-line px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
                  key={value}
                  onClick={() => setOutcome(value)}
                  type="button"
                >
                  {value.replace('-', ' ')}
                </button>
              ))}
            </div>
          </fieldset>
          <button
            className="w-fit rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground focus-visible:outline-2 focus-visible:outline-accent"
            onClick={() => setHasRun(true)}
            type="button"
          >
            Run mutation
          </button>
        </div>
        <div className="rounded-xl border border-workbench-line bg-workbench-surface p-5">
          <p aria-live="polite" className="font-mono text-[11px] leading-5 text-accent">
            {state}
          </p>
          <ol className="mt-5 grid gap-3">
            <li className="rounded-lg bg-workbench-subtle p-4 text-sm">1. Validate input and authorize the actor.</li>
            <li className="rounded-lg bg-workbench-subtle p-4 text-sm">
              2.{' '}
              {mode === 'optimistic'
                ? 'Render the intended state immediately.'
                : 'Keep confirmed UI while the server decides.'}
            </li>
            <li className="rounded-lg bg-workbench-subtle p-4 text-sm">
              3. {hasRun ? outcomeMessage(outcome) : 'Run the scenario to reveal the recovery path.'}
            </li>
          </ol>
        </div>
      </div>
    </InteractiveNotebook>
  );
}
