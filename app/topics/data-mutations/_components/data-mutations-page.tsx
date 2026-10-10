import { LessonSection } from '@/components/ui/lesson-section';
import { PageShell } from '@/components/ui/page-shell';
import { PrincipleStrip } from '@/components/ui/principle-strip';
import { ProductionPattern } from '@/components/ui/production-pattern';
import { ShipChecklist } from '@/components/ui/ship-checklist';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteHeader } from '@/components/ui/site-header';
import { TopicHero } from '@/components/ui/topic-hero';
import { principles, shipChecks } from '../_lib/content';
import { MutationMentalModel } from './mutation-mental-model';
import { MutationTimelineLab } from './mutation-timeline-lab';

export function DataMutationsPage() {
  return (
    <PageShell>
      <SiteHeader section="05 · Architecture" />
      <TopicHero
        category="Architecture"
        metadata={['⌁ Server Actions', '◷ Validate + authorize', '↗ Write → Recover']}
        number="05"
        summary="A field guide to writes that remain correct when users retry, networks fail, and another actor changes the same record."
        title={
          <>
            Make every write
            <br />
            <span className="text-faint">safe to retry.</span>
          </>
        }
      />
      <PrincipleStrip
        description="A mutation changes durable state. The server must validate the request, authorize the actor, and define what happens when confirmation does not arrive."
        heading="Write with intent."
        id="mutation-principles"
        principles={principles}
      />
      <LessonSection
        description="Server Actions are a convenient transport, not a security model. The action itself owns parsing, authorization, the write, and scoped invalidation."
        heading="A write is a contract."
        id="mutation-mental-model"
        label="Mental model"
      >
        <MutationMentalModel />
      </LessonSection>
      <LessonSection
        description="The model below is deterministic. It visualizes the user-facing difference between confirmed and optimistic delivery without pretending to run a backend."
        heading="Choose the recovery path."
        id="mutation-notebook"
        label="Interactive notebook"
      >
        <MutationTimelineLab />
      </LessonSection>
      <LessonSection
        description="Production mutations need stable retry and conflict semantics before their UI can feel fast."
        heading="Patterns that survive shipping."
        id="mutation-patterns"
        label="Production patterns"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <ProductionPattern
            code={`await createCharge({\n  idempotencyKey,\n  amount,\n});`}
            decision="Persist the key with the completed result. A retry must receive the prior outcome, not run the command again."
            description="Idempotency protects non-idempotent writes across retries, double submits, and transport ambiguity."
            filename="app/billing/actions.ts"
            label="Retry contract"
            title="Make retries safe."
            tone="recommended"
          />
          <ProductionPattern
            code={`UPDATE tasks\nSET title = $title, version = version + 1\nWHERE id = $id AND version = $submittedVersion;`}
            decision="A zero-row update is a conflict, not a silent success. Return current data and let the user refresh or reconcile."
            description="Version checks prevent a stale editor from overwriting an intervening change."
            filename="app/tasks/repository.ts"
            label="Concurrency contract"
            title="Reject stale writes."
            tone="neutral"
          />
        </div>
      </LessonSection>
      <ShipChecklist
        checks={shipChecks}
        description="A successful click is not enough. Verify that every write can be authorized, observed, retried, and recovered without corrupting state."
        heading="Before state changes users."
        id="mutation-ship"
      />
      <SiteFooter />
    </PageShell>
  );
}
