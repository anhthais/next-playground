import { io } from 'next/cache';
import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { HeroHalo } from '@/components/hero-halo/hero-halo';
import { listFeaturedProducts } from '@/features/catalog/cache';
import { ProductGrid } from '@/features/catalog/components/product-grid';

export async function CatalogHome({
  searchParams,
}: {
  searchParams: Promise<{ access?: string | string[] }>;
}) {
  await io();
  const products = await listFeaturedProducts();
  const { access } = await searchParams;
  const accessCode = Array.isArray(access) ? access[0] : access;

  return (
    <main className="page-content">
      <section className="page-intro relative isolate w-full max-w-none [&>:not([aria-hidden=true])]:relative [&>:not([aria-hidden=true])]:z-1 [&>:not([aria-hidden=true])]:max-w-[47rem] forced-colors:[&_[aria-hidden=true]]:hidden">
        {accessCode === 'admin-required' ? (
          <p
            className="status-message"
            role="alert"
          >
            Studio requires the Demo admin identity. Open Dev settings, select Demo admin, and
            switch users.
          </p>
        ) : null}
        <HeroHalo />
        <p className="eyebrow">Thoughtful tools for focused work</p>
        <h1>Objects that make the everyday desk work harder.</h1>
        <p>
          Northstar is a real commerce surface for learning how modern Next.js handles data, routes,
          media, cache policy, and failure boundaries.
        </p>
        <Link
          className={buttonVariants()}
          href="/search"
        >
          Browse the catalog
        </Link>
      </section>
      <section
        className="grid gap-6"
        id="featured"
      >
        <div className="flex items-end justify-between gap-4 max-[760px]:flex-col max-[760px]:items-start [&_h2]:mt-2 [&_h2]:mb-0 [&_h2]:text-[clamp(1.5rem,3vw,2.25rem)] [&_h2]:tracking-[-0.045em] [&>a]:text-sm [&>a]:font-semibold [&>a]:text-primary [&>a]:no-underline">
          <div>
            <p className="eyebrow">Featured</p>
            <h2>Start with the essentials.</h2>
          </div>
          <Link href="/search">View all products</Link>
        </div>
        <ProductGrid products={products} />
      </section>
      <section
        className="grid grid-cols-2 border-t max-[760px]:grid-cols-1 [&_a]:grid [&_a]:gap-3 [&_a]:border-b [&_a]:py-5 [&_a]:text-foreground [&_a]:no-underline [&_a]:transition-[color,padding-left] [&_a]:duration-200 [&_a:hover]:pl-2 [&_a:hover]:text-primary [&_a+a]:border-l [&_a+a]:pl-5 max-[760px]:[&_a+a]:border-l-0 max-[760px]:[&_a+a]:pl-0 max-[760px]:[&_a+a:hover]:pl-2 [&_span]:font-mono [&_span]:text-[0.6875rem] [&_span]:font-semibold [&_span]:text-faint [&_strong]:text-lg [&_strong]:tracking-[-0.03em] [&_small]:leading-normal [&_small]:text-muted-foreground"
        aria-label="Catalog categories"
      >
        <Link href="/search?category=lighting">
          <span>01</span>
          <strong>Lighting</strong>
          <small>Focused illumination for considered workspaces.</small>
        </Link>
        <Link href="/search?category=desk-essentials">
          <span>02</span>
          <strong>Desk essentials</strong>
          <small>Useful tools for an orderly, adaptable desk.</small>
        </Link>
      </section>
    </main>
  );
}
