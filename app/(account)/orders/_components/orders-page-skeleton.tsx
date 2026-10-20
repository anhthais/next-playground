import { Skeleton } from '@/components/ui/skeleton';

export function OrdersPageSkeleton() {
  return (
    <section aria-busy="true" className="grid gap-5">
      <div className="grid gap-2">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-12 w-44" />
      </div>
      <ul className="m-0 grid list-none gap-3 p-0">
        {[0, 1, 2, 3, 4].map((row) => (
          <li className="rounded-xl border bg-surface-subtle p-4" key={row}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="grid gap-2">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-32" />
              </div>
              <div className="grid justify-items-end gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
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
