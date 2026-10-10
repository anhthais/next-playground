import { PageShell } from '@/components/ui/page-shell';
import { CodeExample } from '@/components/ui/code-example';
import { LessonSection } from '@/components/ui/lesson-section';
import { PrincipleStrip } from '@/components/ui/principle-strip';
import { ProductionPattern } from '@/components/ui/production-pattern';
import { ShipChecklist } from '@/components/ui/ship-checklist';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteHeader } from '@/components/ui/site-header';
import { TopicHero } from '@/components/ui/topic-hero';
import { principles, shipChecks } from '../_lib/content';
import { FetchStrategyLab } from './fetch-strategy-lab';
import { NetworkLab } from './network-lab';

export function DataFetchingPage() {
  return (
    <PageShell>
      <SiteHeader section="02 · Architecture" />

      <TopicHero
        category="Architecture"
        metadata={['⌁ Server Components', '◷ Cache + Revalidate', '↗ Stream → Ship']}
        number="02"
        summary="A field guide to server-first data flows: start requests early, make freshness explicit, and stream the parts that take longer."
        title={
          <>
            Control the
            <br />
            <span className="text-faint">waiting.</span>
          </>
        }
      />

      <PrincipleStrip
        description="Fetching is a coordination problem across the server, dependency graph, cache, network, and perceived loading state."
        heading="Fetch with intent."
        id="fetching-principles-heading"
        principles={principles}
      />

      <LessonSection
        description="In the App Router, the default boundary is the server. Keep private I/O there, then pass only the smallest useful serializable data to an interactive client surface."
        heading="The request is only half the story."
        id="fetching-mental-model-heading"
        label="Mental model"
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,13,14,0.03)] lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Server-first default</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">Fetch where the data is needed.</h3>
            <p className="mt-3 max-w-2xl leading-6 text-muted">
              Keep database queries, API credentials, and response shaping in a Server Component or server-only module.
              Pass the smallest useful serializable result to a Client Component only when interaction requires it.
            </p>
            <CodeExample
              code={`async function Dashboard() {
  const data = await getDashboardData();

  return <DashboardView data={data} />;
}`}
              explanation="The query remains on the server. Only the shaped, serializable result crosses into an interactive view."
              filename="app/dashboard/page.tsx"
              language="tsx"
              tone="recommended"
            />
          </article>

          <article className="rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,13,14,0.03)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Cache contract</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">Freshness has an owner.</h3>
            <p className="mt-3 leading-6 text-muted">
              Decide whether a resource is static, time-based, on-demand, or always dynamic. Encode that policy next to
              the fetch, then make invalidation part of the write path.
            </p>
          </article>
        </div>
      </LessonSection>

      <LessonSection
        description="Run a deterministic local scenario, observe the critical path in DevTools, then inspect the strategy breakdown to understand whether a waterfall is accidental or required."
        heading="Make the timeline visible."
        id="fetching-notebook-heading"
        label="Interactive notebook"
      >
        <NetworkLab />
        <FetchStrategyLab />
      </LessonSection>

      <LessonSection
        description="A production fetching strategy is explicit about dependency, freshness, failure isolation, and the amount of useful UI available before slow work completes."
        heading="Patterns that survive shipping."
        id="fetching-patterns-heading"
        label="Production patterns"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <ProductionPattern
            code={`const [profile, recommendations] = await Promise.all([
  getProfile(),
  getRecommendations(),
]);`}
            decision="Use this only when neither request depends on the other. Starting both promises before awaiting removes an accidental waterfall."
            description="Independent reads should share the same network window and resolve on the slower request rather than the sum of both durations."
            filename="app/dashboard/page.tsx"
            label="Recommended pattern"
            title="Parallelize independent reads."
            tone="recommended"
          />
          <ProductionPattern
            code={`const team = await getTeam();
const projects = await getProjects(team.id);`}
            decision="Keep the sequence when the second request needs a value from the first. The correct fix is a better boundary or a faster dependency, not fake parallelism."
            description="A real dependency is not an optimization failure. Make it visible, then decide whether it should block the route or stream behind a boundary."
            filename="app/team/page.tsx"
            label="Decision rule"
            title="Preserve real dependencies."
            tone="neutral"
          />
        </div>
      </LessonSection>

      <ShipChecklist
        checks={shipChecks}
        description="A fetching strategy is only production-ready when its timing, freshness, and failure behavior are visible to the team."
        heading="Make latency observable."
        id="fetching-ship-heading"
      />

      <SiteFooter />
    </PageShell>
  );
}
