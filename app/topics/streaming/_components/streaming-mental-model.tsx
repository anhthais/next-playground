import { CodeExample } from '@/components/ui/code-example';
import { SectionLabel } from '@/components/ui/section-label';

const routeSegmentExample = `export default function Loading() {
  return <DashboardSkeleton />;
}`;

const nestedBoundaryExample = `import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <DashboardShell>
      <PrimarySummary />
      <Suspense fallback={<ActivitySkeleton />}>
        <ActivityFeed />
      </Suspense>
    </DashboardShell>
  );
}`;

const lifecycleStages = [
  {
    detail:
      'The route segment starts rendering. Work outside a Suspense boundary can still hold back the first useful response.',
    number: '01',
    title: 'Request begins',
  },
  {
    detail:
      'Next.js can send the layout, route loading state, and any already-resolved server output while slower work continues.',
    number: '02',
    title: 'Stable shell is sent',
  },
  {
    detail:
      'The server completes an async Server Component and includes its rendered result in the React Server Component payload.',
    number: '03',
    title: 'Slow RSC region resolves',
  },
  {
    detail:
      'React replaces the matching fallback when the boundary can reveal its completed content without replacing the rest of the page.',
    number: '04',
    title: 'Boundary reveals',
  },
] as const;

export function StreamingMentalModel() {
  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-2">
      <article className="min-w-0 rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,13,14,0.03)] sm:p-8">
        <SectionLabel>Route boundary</SectionLabel>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
          A segment-level fallback protects navigation.
        </h3>
        <p className="mt-3 leading-6 text-muted">
          A <code className="font-mono text-[0.9em] text-ink">loading.tsx</code> file automatically wraps its route
          segment and children in a Suspense boundary. It gives a navigation an immediate, stable placeholder while that
          segment renders.
        </p>
        <div className="mt-6">
          <CodeExample
            code={routeSegmentExample}
            explanation="Place this file beside the segment’s page. Its fallback should reserve the geometry of the content that will replace it."
            filename="app/dashboard/loading.tsx"
            language="tsx"
            tone="recommended"
          />
        </div>
      </article>

      <article className="min-w-0 rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,13,14,0.03)] sm:p-8">
        <SectionLabel>Nested boundary</SectionLabel>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">Put the wait next to the work.</h3>
        <p className="mt-3 leading-6 text-muted">
          A nearby Suspense boundary lets the useful dashboard shell and primary summary render independently from a
          slower activity feed. The fallback is specific enough to communicate what is still arriving.
        </p>
        <div className="mt-6">
          <CodeExample
            code={nestedBoundaryExample}
            explanation="The activity feed may stream after the dashboard shell. Keep a boundary narrow enough that finished work is not hidden behind one slow dependency."
            filename="app/dashboard/page.tsx"
            language="tsx"
            tone="recommended"
          />
        </div>
      </article>

      <article className="min-w-0 rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,13,14,0.03)] lg:col-span-2 sm:p-8">
        <SectionLabel>Render → reveal</SectionLabel>
        <ol className="mt-6 grid gap-4 md:grid-cols-2" aria-label="Streaming lifecycle">
          {lifecycleStages.map((stage) => (
            <li className="grid grid-cols-[auto_1fr] gap-4 border-t border-line pt-4" key={stage.number}>
              <span className="font-mono text-3xl font-semibold leading-none tracking-[-0.08em] text-faint">
                {stage.number}
              </span>
              <div>
                <h3 className="font-semibold tracking-[-0.02em]">{stage.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{stage.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
          <section className="bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Static shell</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Cacheable or prerendered layout and content can be ready before a request. Keep this shell useful, not
              merely decorative.
            </p>
          </section>
          <section className="bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Dynamic work</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Request-bound reads such as uncached data, headers, or cookies need a narrow Suspense boundary if they
              should not block the shell.
            </p>
          </section>
          <section className="bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Runtime fit</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Streaming is a React rendering contract. Choose Node or Edge based on the dependencies and server APIs
              your dynamic work requires.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
