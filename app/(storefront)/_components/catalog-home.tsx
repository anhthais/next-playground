import { io } from 'next/cache';
import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { HeroHalo } from '@/components/hero-halo/hero-halo';
import { listFeaturedProducts } from '@/features/catalog/cache';
import { ProductGrid } from '@/features/catalog/components/product-grid';

export async function CatalogHome() {
  await io();
  const products = await listFeaturedProducts();

  return (
    <main className="page-content">
      <section className="catalog-statement hero-surface">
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
        className="catalog-section"
        id="featured"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured</p>
            <h2>Start with the essentials.</h2>
          </div>
          <Link href="/search">View all products</Link>
        </div>
        <ProductGrid products={products} />
      </section>
      <section
        className="category-entries"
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
