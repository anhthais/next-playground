import Link from 'next/link';
import { Suspense } from 'react';

import { buttonVariants } from '@/components/button/button-variants';
import { Skeleton } from '@/components/ui/skeleton';
import { ImplementationMap } from '@/features/labs/components/implementation-map';
import { RoutingProbe } from '@/features/labs/components/routing-probe';

export default function RoutingLabPage() {
  return (
    <main className="page-content">
      <header className="page-intro">
        <p className="eyebrow">Routing and delivery lab</p>
        <h1>Compare route trees without inventing a second product flow.</h1>
        <p>
          Open Search first, then select a product to observe interception. Open a product link
          directly or reload it to observe the canonical full-page route.
        </p>
      </header>
      <div className="flex flex-wrap gap-3">
        <Link
          className={buttonVariants()}
          href="/search"
        >
          Start soft-navigation scenario
        </Link>
        {/* This anchor intentionally bypasses client routing to demonstrate a hard navigation. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          className={buttonVariants({ variant: 'outline' })}
          href="/products/aurora-desk-lamp"
        >
          Hard product navigation
        </a>
        <Link
          className={buttonVariants({ variant: 'outline' })}
          href="/account"
        >
          Parallel account slots
        </Link>
      </div>
      <Suspense fallback={<Skeleton className="h-32 w-full" />}>
        <RoutingProbe
          evidence={{
            dataPolicy: 'public-cached',
            matchedSlots: [],
            navigationHint: 'hard',
            presentation: 'full-page',
            preview: false,
          }}
        />
      </Suspense>
      <ImplementationMap
        files={[
          'app/(storefront)/search/@quickView/(..)products/[slug]/page.tsx',
          'app/(account)/account/layout.tsx',
          'features/catalog/preview.ts',
          'app/sitemap.ts',
          'app/robots.ts',
        ]}
      />
    </main>
  );
}
