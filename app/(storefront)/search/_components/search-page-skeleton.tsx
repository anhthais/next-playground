import { Skeleton } from '@/components/ui/skeleton';

export function SearchPageSkeleton() {
  return (
    <section
      aria-busy="true"
      className="grid gap-6 [&_h1]:m-0 [&_h2]:m-0 [&_p]:m-0"
    >
      <Skeleton className="h-10 w-56" />
      {[0, 1, 2, 3].map((row) => (
        <div
          className="grid grid-cols-[7rem_1fr] gap-4"
          key={row}
        >
          <Skeleton className="h-28" />
          <div className="grid content-center gap-3">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
      ))}
    </section>
  );
}
