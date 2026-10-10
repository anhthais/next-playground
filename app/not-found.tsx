import Link from 'next/link';
import { PageShell } from '@/components/ui/page-shell';
import { SiteHeader } from '@/components/ui/site-header';

export default function NotFound() {
  return (
    <PageShell>
      <SiteHeader section="Not found" />
      <section className="grid min-h-[75vh] place-content-center text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em]">Topic not found.</h1>
        <p className="mx-auto mt-4 max-w-md leading-6 text-muted">
          This lesson does not exist yet. Return to the catalog to choose an available topic.
        </p>
        <Link
          className="mx-auto mt-8 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
          href="/"
        >
          Browse topics
        </Link>
      </section>
    </PageShell>
  );
}
