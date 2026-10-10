import { LessonSection } from '@/components/ui/lesson-section';
import { PageShell } from '@/components/ui/page-shell';
import { PrincipleStrip } from '@/components/ui/principle-strip';
import { ProductionPattern } from '@/components/ui/production-pattern';
import { ShipChecklist } from '@/components/ui/ship-checklist';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteHeader } from '@/components/ui/site-header';
import { TopicHero } from '@/components/ui/topic-hero';
import { principles, shipChecks } from '../_lib/content';
import { BoundaryPlanner } from './boundary-planner';
import { StreamingMentalModel } from './streaming-mental-model';

const narrowBoundaryExample = `import { Suspense } from "react";

<Suspense fallback={<ActivitySkeleton />}>
  <ActivityFeed />
</Suspense>`;

const broadBoundaryExample = `import { Suspense } from "react";

<Suspense fallback={<DashboardSkeleton />}>
  <Dashboard />
</Suspense>`;

export function StreamingPage() {
  return (
    <PageShell>
      <SiteHeader section="03 · Rendering" />

      <TopicHero
        category="Rendering"
        metadata={['⌁ Server Components', '◌ Suspense', '↗ Render → Reveal']}
        number="03"
        summary="A field guide to progressive rendering: send the parts a person can use, then reveal slow work without hiding the rest of the route."
        title={
          <>
            Send the shell
            <br />
            <span className="text-faint">before the wait.</span>
          </>
        }
      />

      <PrincipleStrip
        description="Streaming turns one all-or-nothing response into a deliberate reveal order. The right boundary protects useful work, stable geometry, and recoverable failure."
        heading="Render with intent."
        id="streaming-principles-heading"
        principles={principles}
      />

      <LessonSection
        description="Route-level loading states protect navigation. Nested Suspense boundaries keep slower, deferrable work from hiding a useful shell, while React Server Components carry completed server output to the browser."
        heading="A boundary is a product decision."
        id="streaming-mental-model-heading"
        label="Mental model"
      >
        <StreamingMentalModel />
      </LessonSection>

      <LessonSection
        description="Choose what blocks the shell, what can reveal later, and what may fail independently. This is a deterministic planning model, not a simulation of server network chunks."
        heading="Plan the first useful screen."
        id="streaming-notebook-heading"
        label="Interactive notebook"
      >
        <BoundaryPlanner />
      </LessonSection>

      <LessonSection
        description="Production boundaries are small enough to preserve completed work, but meaningful enough that a fallback communicates what is still arriving."
        heading="Patterns that survive shipping."
        id="streaming-patterns-heading"
        label="Production patterns"
      >
        <div className="grid min-w-0 gap-5 lg:grid-cols-2">
          <div className="min-w-0">
            <ProductionPattern
              code={narrowBoundaryExample}
              decision="Keep the boundary around the slow, deferrable region. The dashboard shell and primary task remain useful while activity resolves."
              description="Place a fallback next to the work it represents when the rest of the route can safely render without it."
              filename="app/dashboard/page.tsx"
              label="Recommended pattern"
              title="Stream the deferrable region."
              tone="recommended"
            />
          </div>
          <div className="min-w-0">
            <ProductionPattern
              code={broadBoundaryExample}
              decision="A single slow child can replace the entire dashboard with a generic placeholder. Split the boundary where users can still orient and act."
              description="Avoid wrapping a complete route when only one region is slow; the broad fallback hides already-available, task-critical UI."
              filename="app/dashboard/page.tsx"
              label="Failure mode"
              title="Do not hide useful work."
              tone="avoid"
            />
          </div>
        </div>
      </LessonSection>

      <ShipChecklist
        checks={shipChecks}
        description="A streamed route is ready to ship when its geometry, accessible states, failure behavior, runtime fit, and reveal order hold under a slow connection."
        heading="Make the reveal trustworthy."
        id="streaming-ship-heading"
      />

      <SiteFooter />
    </PageShell>
  );
}
