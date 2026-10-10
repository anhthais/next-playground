import { LessonSection } from '@/components/ui/lesson-section';
import { PageShell } from '@/components/ui/page-shell';
import { PrincipleStrip } from '@/components/ui/principle-strip';
import { ProductionPattern } from '@/components/ui/production-pattern';
import { ShipChecklist } from '@/components/ui/ship-checklist';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteHeader } from '@/components/ui/site-header';
import { TopicHero } from '@/components/ui/topic-hero';
import { principles, shipChecks } from '../_lib/content';
import { SearchContractLab } from './search-contract-lab';
import { SearchMentalModel } from './search-mental-model';

export function SearchPaginationPage() {
  return (
    <PageShell>
      <SiteHeader section="04 · Data contracts" />
      <TopicHero
        category="Data contracts"
        metadata={['⌁ Server Components', '◷ URL state', '↗ Search → Navigate']}
        number="04"
        summary="A field guide to result sets that stay shareable, crawlable, and stable as data changes."
        title={
          <>
            Make every result set
            <br />
            <span className="text-faint">reproducible.</span>
          </>
        }
      />
      <PrincipleStrip
        description="Search is a public contract between an address, a server query, and a navigation model—not a local input value."
        heading="Navigate with intent."
        id="search-principles"
        principles={principles}
      />
      <LessonSection
        description="Normalize URL state before a query and let ordinary links describe every reachable result set."
        heading="The URL is the query contract."
        id="search-mental-model"
        label="Mental model"
      >
        <SearchMentalModel />
      </LessonSection>
      <LessonSection
        description="Use fixed fixtures to expose offset drift and cursor continuity without pretending to simulate a database or network."
        heading="See the contract change."
        id="search-notebook"
        label="Interactive notebook"
      >
        <SearchContractLab />
      </LessonSection>
      <LessonSection
        description="The right pagination model follows the collection's ordering and churn, not a visual preference."
        heading="Patterns that survive shipping."
        id="search-patterns"
        label="Production patterns"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <ProductionPattern
            code={'router.replace(`/search?q=${encodeURIComponent(value)}`);'}
            decision="Replace incremental query state so typing does not create a history entry per character."
            description="Keep the client boundary small; results continue to be owned by the server route."
            filename="search-input.tsx"
            label="Recommended pattern"
            title="Replace the URL, not the truth."
            tone="recommended"
          />
          <ProductionPattern
            code={'ORDER BY published_at DESC, id DESC\nWHERE (published_at, id) < ($cursorDate, $cursorId)'}
            decision="A cursor needs a stable sort and unique tie-breaker. Keep the token opaque to callers."
            description="Prefer cursor traversal for large, changing feeds when page numbers and totals are not reliable."
            filename="articles.sql"
            label="Navigation contract"
            title="Cursor follows a stable order."
            tone="neutral"
          />
        </div>
      </LessonSection>
      <ShipChecklist
        checks={shipChecks}
        description="Search quality includes the browser address bar, assistive technology, and the data contract behind each navigation control."
        heading="Before results reach users."
        id="search-ship"
      />
      <SiteFooter />
    </PageShell>
  );
}
