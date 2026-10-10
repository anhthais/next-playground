import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/page-shell';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteHeader } from '@/components/ui/site-header';
import { LandingHero } from './_components/landing-hero';
import { TopicIndexItem } from './_components/topic-index-item';
import { topics } from './_lib/topic-registry';

export const metadata: Metadata = {
  title: 'Next.js Playground',
  description: 'Production-shaped lessons for learning modern Next.js.',
};

const principles = [
  { number: '01', label: 'Deep dive', detail: 'Mental models before APIs' },
  { number: '02', label: 'Real code', detail: 'Production-shaped examples' },
  { number: '03', label: 'Dev → Ship', detail: 'Full lifecycle thinking' },
] as const;

export default function HomePage() {
  return (
    <PageShell>
      <SiteHeader section="Curriculum" />

      <LandingHero />

      <section
        aria-label="Learning principles"
        className="motion-reveal grid border-x border-b border-t border-line sm:grid-cols-3"
      >
        {principles.map((principle) => (
          <div
            className="grid min-h-[112px] grid-cols-[56px_1fr] items-center gap-4 border-b border-line px-5 py-6 last:border-b-0 sm:min-h-[128px] sm:border-b-0 sm:border-r sm:px-6 sm:py-7 sm:last:border-r-0"
            key={principle.number}
          >
            <span className="flex self-stretch items-center font-mono text-4xl font-medium leading-none tracking-[-0.08em] text-accent sm:text-5xl">
              {principle.number}
            </span>
            <div>
              <b className="block text-sm font-semibold leading-5 tracking-[-0.01em]">{principle.label}</b>
              <small className="mt-2 block text-xs leading-5 text-faint">{principle.detail}</small>
            </div>
          </div>
        ))}
      </section>

      <section className="motion-reveal px-5 py-16 sm:px-7 sm:py-20" aria-labelledby="topics-heading">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_2fr] md:items-end">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent">Curriculum</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl" id="topics-heading">
              Topic index
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-muted md:justify-self-end">
            Each chapter isolates one idea, follows it through the framework, and ends where production engineering
            begins.
          </p>
        </div>

        <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_1px_2px_rgba(11,13,14,0.03)]">
          {topics.map((topic) => (
            <TopicIndexItem key={topic.slug} topic={topic} />
          ))}
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
