'use client';

import { useState } from 'react';
import { InteractiveNotebook } from '@/components/ui/interactive-notebook';
import { scenarios } from '../_lib/content';
import { getSearchPreview } from '../_lib/preview-contract';
import type { RouteScenario } from '../_lib/types';

function BooleanSignal({ value }: { value: boolean }) {
  return <span className={value ? 'text-signal' : 'text-workbench-faint'}>{value ? 'eligible' : 'not emitted'}</span>;
}

export function SearchPreviewInspector() {
  const [scenario, setScenario] = useState<RouteScenario>('public-detail');
  const preview = getSearchPreview(scenario);
  const selectedScenario = scenarios.find((item) => item.id === scenario) ?? scenarios[0];

  return (
    <InteractiveNotebook
      description="Switch route states to inspect the metadata contract a production application should derive before rendering search and social signals."
      heading="Model indexability as route state."
      id="search-preview-inspector"
      label="Search preview inspector"
    >
      <div className="grid min-w-0 gap-6 lg:grid-cols-[0.72fr_1.28fr]">
        <fieldset className="min-w-0">
          <legend className="font-mono text-[10px] uppercase tracking-[0.12em] text-workbench-faint">
            Route scenario
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {scenarios.map((item) => (
              <button
                aria-pressed={scenario === item.id}
                className="min-w-0 rounded-xl border border-workbench-line px-4 py-3 text-left transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
                key={item.id}
                onClick={() => setScenario(item.id)}
                type="button"
              >
                <span className="block text-sm font-semibold">{item.label}</span>
                <span className="mt-1 block break-words font-mono text-[10px] leading-4 text-workbench-faint">
                  {item.route}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-workbench-faint">{selectedScenario.context}</p>
        </fieldset>

        <div className="min-w-0 overflow-hidden rounded-xl border border-workbench-line bg-workbench-surface">
          <div className="border-b border-workbench-line px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-workbench-faint">Derived decision</p>
            <p aria-live="polite" className="mt-2 text-sm font-medium leading-6 text-accent">
              {selectedScenario.label}: {preview.robots}
            </p>
          </div>

          <div className="min-w-0 p-5">
            <div className="rounded-lg bg-white px-4 py-4 text-[#202124]">
              <p className="break-words text-sm leading-5 text-[#202124]">
                {preview.canonical ?? selectedScenario.route}
              </p>
              <h4 className="mt-1 break-words text-xl font-medium leading-7 text-[#1a0dab]">{preview.title}</h4>
              <p className="mt-1 break-words text-sm leading-5 text-[#4d5156]">{preview.description}</p>
            </div>

            <dl className="mt-5 divide-y divide-workbench-line border-y border-workbench-line text-sm">
              <div className="grid min-w-0 gap-1 py-3 sm:grid-cols-[120px_1fr]">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-workbench-faint">Canonical</dt>
                <dd className="min-w-0 break-words text-workbench-muted">{preview.canonical ?? 'none'}</dd>
              </div>
              <div className="grid min-w-0 gap-1 py-3 sm:grid-cols-[120px_1fr]">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-workbench-faint">Robots</dt>
                <dd className="break-words text-workbench-muted">{preview.robots}</dd>
              </div>
              <div className="grid min-w-0 gap-1 py-3 sm:grid-cols-[120px_1fr]">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-workbench-faint">JSON-LD</dt>
                <dd className="break-words">
                  <BooleanSignal value={preview.jsonLdEligible} />
                </dd>
              </div>
              <div className="grid min-w-0 gap-1 py-3 sm:grid-cols-[120px_1fr]">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-workbench-faint">Why</dt>
                <dd className="break-words leading-6 text-workbench-muted">{preview.decision}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </InteractiveNotebook>
  );
}
