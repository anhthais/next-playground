import { Skeleton } from '@/components/ui/skeleton';

import { SearchPageSkeleton } from './_components/search-page-skeleton';

export default function SearchLoading() {
  return (
    <main
      aria-busy="true"
      className="page-content"
    >
      <div className="grid gap-4">
        <Skeleton className="h-8 w-60" />
        <Skeleton className="h-12 w-full" />
      </div>
      <SearchPageSkeleton />
    </main>
  );
}
