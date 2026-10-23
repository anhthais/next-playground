import { Suspense } from 'react';

import { SearchForm } from '@/app/(storefront)/search/_components/search-form';
import { SearchResults } from '@/app/(storefront)/search/_components/search-results';
import { HeroHalo } from '@/components/hero-halo/hero-halo';
import { Skeleton } from '@/components/ui/skeleton';

import { SearchPageSkeleton } from './_components/search-page-skeleton';

export default function SearchPage({ searchParams }: PageProps<'/search'>) {
  return (
    <main className="page-content">
      <header className="page-intro relative isolate w-full max-w-none [&>:not([aria-hidden=true])]:relative [&>:not([aria-hidden=true])]:z-1 [&>:not([aria-hidden=true])]:max-w-[47rem] forced-colors:[&_[aria-hidden=true]]:hidden">
        <HeroHalo />
        <p className="eyebrow">Catalog search</p>
        <h1>Find the tools that fit your workspace.</h1>
        <p>
          Search is URL-owned, so a result set is shareable, revisit-able, and works without client
          JavaScript.
        </p>
      </header>
      <Suspense fallback={<Skeleton className="h-32 w-full" />}>
        <SearchForm searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<SearchPageSkeleton />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
