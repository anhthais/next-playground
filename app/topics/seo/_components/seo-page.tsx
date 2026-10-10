import { LessonSection } from '@/components/ui/lesson-section';
import { PageShell } from '@/components/ui/page-shell';
import { PrincipleStrip } from '@/components/ui/principle-strip';
import { ProductionPattern } from '@/components/ui/production-pattern';
import { ShipChecklist } from '@/components/ui/ship-checklist';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteHeader } from '@/components/ui/site-header';
import { TopicHero } from '@/components/ui/topic-hero';
import { principles, shipChecks } from '../_lib/content';
import { SearchPreviewInspector } from './search-preview-inspector';
import { SeoMentalModel } from './seo-mental-model';

const publicDetailCode = `export async function generateMetadata({ params }: PageProps<'/guides/[slug]'>) {
  const { slug } = await params;
  const guide = await getPublicGuide(slug);

  if (!guide) notFound();

  return {
    title: guide.title,
    alternates: {
      canonical: new URL(\`/guides/\${guide.slug}\`, siteOrigin),
    },
  } satisfies Metadata;
}`;

const filteredResultsCode = `export async function generateMetadata({ searchParams }: PageProps<'/guides'>) {
  const filters = normalizeFilters(await searchParams);

  if (filters.isCuratedLanding) {
    return { alternates: { canonical: '/guides' } };
  }

  return {
    alternates: { canonical: '/guides' },
    robots: { index: false, follow: true },
  } satisfies Metadata;
}`;

export function SeoPage() {
  return (
    <PageShell>
      <SiteHeader section="08 · Discovery" />
      <TopicHero
        category="Discovery"
        metadata={['⌁ Metadata API', '↗ Canonical identity', '◉ Crawl policy']}
        number="08"
        summary="A production guide to expressing route identity, controlling duplicate URL states, and publishing search signals that match visible public content."
        title={
          <>
            Make every public route
            <br />
            <span className="text-faint">explain itself.</span>
          </>
        }
      />

      <PrincipleStrip
        description="SEO is an output of route correctness. Resource existence, canonical identity, indexability, and structured data must resolve from the same state."
        heading="Publish coherent signals."
        id="seo-principles"
        principles={principles}
      />

      <LessonSection
        description="The metadata graph starts with a validated resource, a trusted origin, and an explicit decision about whether this URL deserves discovery."
        heading="Treat SEO as a route contract."
        id="seo-mental-model"
        label="Mental model"
      >
        <SeoMentalModel />
      </LessonSection>

      <LessonSection
        description="A title is never the whole decision. Compare a public detail page with filtered, private, and missing route states."
        heading="Inspect the search contract."
        id="seo-notebook"
        label="Interactive notebook"
      >
        <SearchPreviewInspector />
      </LessonSection>

      <LessonSection
        description="Production metadata should be deterministic: validate dynamic resources and collapse low-value query combinations onto a durable landing page."
        heading="Patterns that survive shipping."
        id="seo-patterns"
        label="Production patterns"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <ProductionPattern
            code={publicDetailCode}
            decision="Resolve the record first, then derive metadata from its normalized identity. Missing records terminate through notFound()."
            description="A public detail page earns a canonical URL only after its slug maps to a visible, indexable resource."
            filename="app/guides/[slug]/page.tsx"
            label="Public detail"
            title="Validate before canonicalizing."
            tone="recommended"
          />
          <ProductionPattern
            code={filteredResultsCode}
            decision="Keep result links crawlable while preventing arbitrary filter combinations from competing with the curated /guides landing page."
            description="Query state can be useful to people without deserving a separate index entry for every combination."
            filename="app/guides/page.tsx"
            label="Query policy"
            title="Canonicalize filters deliberately."
            tone="recommended"
          />
        </div>
      </LessonSection>

      <ShipChecklist
        checks={shipChecks}
        description="Search correctness spans rendering, content operations, security, and observability. Review the whole contract before release."
        heading="Before discovery signals ship."
        id="seo-ship"
      />
      <SiteFooter />
    </PageShell>
  );
}
