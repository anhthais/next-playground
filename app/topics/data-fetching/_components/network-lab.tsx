'use client';

import { useState } from 'react';
import { InteractiveNotebook } from '@/components/ui/interactive-notebook';

type Strategy = 'sequential' | 'parallel';
type Outcome = 'success' | 'empty' | 'error';

interface RequestResult {
  duration: number;
  message: string;
  status: string;
}

const resources = ['profile', 'recommendations'] as const;

export function NetworkLab() {
  const [strategy, setStrategy] = useState<Strategy>('sequential');
  const [outcome, setOutcome] = useState<Outcome>('success');
  const [result, setResult] = useState<RequestResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  async function runScenario() {
    setIsRunning(true);
    setResult(null);
    const startedAt = performance.now();
    const query = `outcome=${outcome}&latency=420`;

    try {
      const requestResource = (resource: (typeof resources)[number]) =>
        fetch(`/api/playground/data-fetching/${resource}?${query}`);
      const responses =
        strategy === 'parallel'
          ? await Promise.all(resources.map(requestResource))
          : [await requestResource(resources[0]), await requestResource(resources[1])];
      const failedResponse = responses.find((response) => !response.ok);

      setResult({
        duration: Math.round(performance.now() - startedAt),
        message: failedResponse
          ? 'One resource failed. The page should preserve useful content.'
          : outcome === 'empty'
            ? 'The API returned an intentional empty state.'
            : 'Both resources resolved successfully.',
        status: failedResponse ? `${failedResponse.status} response` : '200 response',
      });
    } catch {
      setResult({
        duration: Math.round(performance.now() - startedAt),
        message: 'The request could not reach the local simulator.',
        status: 'network error',
      });
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <InteractiveNotebook
      description="Run the same two local requests with different orchestration. Open DevTools Network and compare the critical path."
      heading="Feel the waterfall."
      id="network-lab-heading"
      label="Runnable network lab"
    >
      <p className="-mt-4 mb-5 font-mono text-[11px] leading-5 text-accent">
        No external API · deterministic latency · inspectable headers
      </p>
      <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset>
            <legend className="font-mono text-[10px] uppercase tracking-[0.12em] text-workbench-faint">
              Orchestration
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-workbench-subtle p-1">
              {(['sequential', 'parallel'] as const).map((option) => (
                <button
                  className={`rounded-lg px-3 py-2 text-sm capitalize transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none ${
                    strategy === option
                      ? 'bg-accent font-semibold text-accent-foreground'
                      : 'text-workbench-muted hover:text-workbench-ink'
                  }`}
                  key={option}
                  onClick={() => setStrategy(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-workbench-faint">
            Response
            <select
              className="mt-2 block w-full rounded-lg border border-workbench-line bg-workbench-surface px-3 py-2 font-sans text-sm normal-case tracking-normal text-workbench-ink outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-accent"
              onChange={(event) => setOutcome(event.target.value as Outcome)}
              value={outcome}
            >
              <option className="text-ink" value="success">
                Success
              </option>
              <option className="text-ink" value="empty">
                Empty state
              </option>
              <option className="text-ink" value="error">
                Error response
              </option>
            </select>
          </label>
        </div>

        <button
          className="w-fit rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none"
          disabled={isRunning}
          onClick={runScenario}
          type="button"
        >
          {isRunning ? 'Running…' : 'Run scenario'}
        </button>

        <div className="grid gap-3 border-t border-workbench-line pt-5 sm:grid-cols-3">
          {resources.map((resource) => (
            <div className="rounded-lg bg-workbench-surface p-4" key={resource}>
              <p className="font-mono text-[10px] uppercase text-accent">{resource}</p>
              <p className="mt-2 text-sm text-workbench-muted">
                {strategy === 'parallel'
                  ? 'starts at t=0'
                  : resource === 'profile'
                    ? 'starts at t=0'
                    : 'starts after profile'}
              </p>
            </div>
          ))}
          <div className="rounded-lg bg-workbench-surface p-4">
            <p className="font-mono text-[10px] uppercase text-accent">result</p>
            <p className="mt-2 text-sm text-workbench-muted">
              {result ? `${result.duration}ms · ${result.status}` : 'not run yet'}
            </p>
          </div>
        </div>

        {result ? (
          <p className="border-l-2 border-accent pl-4 text-sm leading-6 text-workbench-muted">{result.message}</p>
        ) : null}
      </div>
    </InteractiveNotebook>
  );
}
