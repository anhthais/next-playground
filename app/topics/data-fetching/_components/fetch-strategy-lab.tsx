import { InteractiveNotebook } from '@/components/ui/interactive-notebook';
import { CodeBlock } from '@/components/ui/code-block';
import { strategies } from '../_lib/content';

export function FetchStrategyLab() {
  return (
    <InteractiveNotebook
      description="Open a strategy to inspect its request order. The right pattern is determined by dependency, freshness, and how much of the page can become useful early."
      heading="Inspect the request graph."
      id="fetch-strategy-lab-heading"
      label="Strategy notebook"
    >
      <div className="grid min-w-0 gap-2">
        {strategies.map((strategy, index) => (
          <details
            className="group min-w-0 overflow-hidden rounded-xl border border-workbench-line bg-workbench-surface open:border-accent"
            key={strategy.id}
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 outline-none transition-colors duration-200 marker:hidden group-hover:bg-workbench-subtle focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none">
              <span className="flex items-center gap-4">
                <span className="font-mono text-[10px] text-accent">0{index + 1}</span>
                <span className="font-semibold">{strategy.label}</span>
              </span>
              <span
                aria-hidden="true"
                className="text-xl text-workbench-faint transition-transform duration-200 group-open:rotate-45 group-open:text-accent motion-reduce:transition-none"
              >
                +
              </span>
            </summary>

            <div className="notebook-panel grid min-w-0 gap-6 border-t border-workbench-line px-4 py-5 md:grid-cols-[0.8fr_1.2fr]">
              <div className="min-w-0">
                <p className="text-sm leading-6 text-workbench-muted">{strategy.summary}</p>
                <p className="mt-4 font-mono text-[11px] leading-5 text-accent">{strategy.useWhen}</p>
              </div>
              <div className="min-w-0">
                <ol className="grid gap-3 border-l-2 border-accent pl-4 text-sm text-workbench-muted">
                  {strategy.timeline.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <div className="notebook-code mt-5">
                  <CodeBlock code={strategy.code} compact filename="request-flow.ts" language="tsx" />
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>
    </InteractiveNotebook>
  );
}
