import { Skeleton } from '@/components/ui/skeleton';

import { AccountPanel } from '../../_components/account-panel';

export function OrdersPanelSkeleton() {
  return (
    <AccountPanel
      aria-busy="true"
      className="w-full"
    >
      <div className="flex items-end justify-between gap-4">
        <div className="grid gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-8 w-40" />
        </div>
        <Skeleton className="h-4 w-16" />
      </div>
      <ul className="m-0 grid list-none gap-3 p-0">
        {[0, 1, 2].map((row) => (
          <li className="rounded-xl border bg-surface-subtle p-4" key={row}>
            <div className="flex items-center justify-between gap-4">
              <div className="grid gap-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-28" />
              </div>
              <div className="grid justify-items-end gap-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </AccountPanel>
  );
}
