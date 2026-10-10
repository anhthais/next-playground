import { LessonSection } from '@/components/ui/lesson-section';
import { PageShell } from '@/components/ui/page-shell';
import { PrincipleStrip } from '@/components/ui/principle-strip';
import { ProductionPattern } from '@/components/ui/production-pattern';
import { ShipChecklist } from '@/components/ui/ship-checklist';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteHeader } from '@/components/ui/site-header';
import { TopicHero } from '@/components/ui/topic-hero';
import { principles, shipChecks } from '../_lib/content';
import { CacheInspector } from './cache-inspector';
import { CacheMentalModel } from './cache-mental-model';

export function CachingPage() {
  return (
    <PageShell>
      <SiteHeader section="07 · Architecture" />
      <TopicHero
        category="Architecture"
        metadata={['⌁ Data Cache', '◷ Revalidation', '↗ Cache → Invalidate']}
        number="07"
        summary="A field guide to where resolved work lives, how it becomes stale, and which operation owns making it fresh again."
        title={
          <>
            Freshness is an
            <br />
            <span className="text-faint">ownership contract.</span>
          </>
        }
      />
      <PrincipleStrip
        description="Caching is not one switch. Each layer has a representation, key, lifetime, and invalidator that must agree with the resource contract."
        heading="Cache with intent."
        id="cache-principles"
        principles={principles}
      />
      <LessonSection
        description="Public and personalized resources require different keys and reuse rules. Put freshness policy beside the resource, not in a global guess."
        heading="A cached value has an owner."
        id="cache-mental-model"
        label="Mental model"
      >
        <CacheMentalModel />
      </LessonSection>
      <LessonSection
        description="Choose a policy and an event to see which cache representations are reusable, stale, bypassed, or invalidated."
        heading="Make freshness inspectable."
        id="cache-notebook"
        label="Interactive notebook"
      >
        <CacheInspector />
      </LessonSection>
      <LessonSection
        description="The safest cache strategy makes private boundaries explicit and invalidates only the resource affected by a successful write."
        heading="Patterns that survive shipping."
        id="cache-patterns"
        label="Production patterns"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <ProductionPattern
            code={`await updateCatalogItem(input);\nrevalidateTag('catalog');`}
            decision="Invalidate the resource tag after the write commits. Do not flush unrelated paths as a substitute for ownership."
            description="Tags model data resources and allow multiple routes to converge on the same freshness contract."
            filename="app/catalog/actions.ts"
            label="Recommended pattern"
            title="Invalidate the resource, not the world."
            tone="recommended"
          />
          <ProductionPattern
            code={`await fetch('/api/account', {\n  cache: 'no-store',\n});`}
            decision="Personalized responses must not enter a shared public cache key. Include relevant public dimensions in a key; keep private reads request-bound."
            description="This avoids cross-user leakage and makes dynamic rendering a deliberate security decision."
            filename="app/account/data.ts"
            label="Safety boundary"
            title="Private data bypasses reuse."
            tone="avoid"
          />
        </div>
      </LessonSection>
      <ShipChecklist
        checks={shipChecks}
        description="Cache correctness includes privacy, freshness, invalidation latency, and origin stability under load—not just a higher hit rate."
        heading="Before stale state ships."
        id="cache-ship"
      />
      <SiteFooter />
    </PageShell>
  );
}
