import { Skeleton } from '@/components/ui/skeleton';

export function StudioIndexSkeleton() {
  return (
    <section aria-busy="true" className="grid content-start gap-5">
      <Skeleton className="h-12 w-44" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-9 w-full max-w-xl" />
        <Skeleton className="h-10 w-32" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-4 w-24" />
      </div>
      <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 12 }, (_, index) => (
          <li className="overflow-hidden rounded-xl border bg-surface" key={index}>
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <div className="flex items-center justify-between gap-2 p-3">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-16 rounded-full" />
            </div>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-3 border-t pt-4">
        <Skeleton className="h-4 w-36" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-16" />
        </div>
      </div>
    </section>
  );
}
