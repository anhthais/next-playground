import { CodeExample } from '@/components/ui/code-example';
import { SectionLabel } from '@/components/ui/section-label';

const dynamicMetadataCode = `import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const origin = new URL('https://example.com');

export async function generateMetadata({ params }: PageProps<'/guides/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getPublicGuide(slug);

  if (!guide) notFound();

  const canonical = new URL(\`/guides/\${guide.slug}\`, origin);

  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical },
    openGraph: { title: guide.title, description: guide.summary, url: canonical },
    twitter: { card: 'summary_large_image', title: guide.title, description: guide.summary },
  };
}`;

const robotsCode = `import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/workspace/'] },
    sitemap: 'https://example.com/sitemap.xml',
  };
}`;

const sitemapCode = `import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const guides = await getPublicGuides();

  return guides.map((guide) => ({
    url: \`https://example.com/guides/\${guide.slug}\`,
    lastModified: guide.updatedAt,
  }));
}`;

const jsonLdCode = `const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: guide.title,
  description: guide.summary,
};

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  }}
/>`;

export function SeoMentalModel() {
  return (
    <div className="grid gap-5">
      <article className="min-w-0 rounded-[20px] border border-line bg-surface p-6">
        <SectionLabel>Route contract</SectionLabel>
        <h3 className="mt-2 max-w-2xl text-2xl font-semibold tracking-[-0.05em]">
          Validate the resource before publishing its identity.
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          In Next.js 16, route params are asynchronous. Resolve them, load the public resource, and call{' '}
          <code className="font-mono text-xs text-ink">notFound()</code> before returning metadata for a missing slug.
        </p>
        <div className="mt-5">
          <CodeExample
            code={dynamicMetadataCode}
            explanation="The database record supplies the stable slug. A trusted origin supplies the host. Raw request headers never decide the canonical URL."
            filename="app/guides/[slug]/page.tsx"
            language="tsx"
            tone="recommended"
          />
        </div>
      </article>

      <div className="grid gap-5 lg:grid-cols-2">
        <article className="min-w-0 rounded-[20px] border border-line bg-surface p-6">
          <SectionLabel>Crawl discovery</SectionLabel>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">Expose only durable public URLs.</h3>
          <div className="mt-5 grid gap-4">
            <CodeExample
              code={robotsCode}
              explanation="robots.txt guides compliant crawlers; it does not protect private data. Authentication remains mandatory."
              filename="app/robots.ts"
              language="ts"
            />
            <CodeExample
              code={sitemapCode}
              explanation="Generate entries from public records instead of mirroring every URL shape your application can render."
              filename="app/sitemap.ts"
              language="ts"
            />
          </div>
          <p className="mt-4 text-xs leading-5 text-faint">
            These are teaching artifacts. This playground intentionally does not register live robots or sitemap routes.
          </p>
        </article>

        <article className="min-w-0 rounded-[20px] border border-line bg-surface p-6">
          <SectionLabel>Structured data</SectionLabel>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">Describe what the user can actually see.</h3>
          <p className="mt-3 text-sm leading-6 text-muted">
            Emit JSON-LD only for a validated public resource. Keep it in parity with visible content and escape
            less-than characters so user-controlled text cannot close the script element.
          </p>
          <div className="mt-5">
            <CodeExample
              code={jsonLdCode}
              explanation="Server-render the script beside the page content. Never serialize untrusted JSON without escaping it for HTML."
              filename="app/guides/[slug]/page.tsx"
              language="tsx"
              tone="recommended"
            />
          </div>
        </article>
      </div>
    </div>
  );
}
