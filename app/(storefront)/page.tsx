import { Suspense } from 'react';

import { CatalogHome } from '@/app/(storefront)/_components/catalog-home';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage({ searchParams }: PageProps<'/'>) {
  return (
    <Suspense fallback={<CatalogHomeSkeleton />}>
      <CatalogHome searchParams={searchParams} />
    </Suspense>
  );
}

function CatalogHomeSkeleton() {
  return (
    <main
      aria-busy="true"
      className="grid flex-1 gap-[clamp(2.5rem,6vw,5rem)] py-[clamp(3rem,7vw,6rem)]"
    >
      <div className="grid gap-4">
        <Skeleton className="h-3 w-48" />
        <Skeleton className="h-36 w-full max-w-3xl" />
        <Skeleton className="h-8 w-40" />
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton
            className="h-80"
            key={index}
          />
        ))}
      </div>
    </main>
  );
}
