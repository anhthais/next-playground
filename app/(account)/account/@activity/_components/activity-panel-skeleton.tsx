import { Skeleton } from '@/components/ui/skeleton';

import { AccountPanel } from '../../_components/account-panel';

export function ActivityPanelSkeleton() {
  return (
    <AccountPanel
      aria-busy="true"
      className="w-full"
    >
      <div className="grid gap-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-8 w-56" />
      </div>
      <ol className="m-0 grid list-none gap-0 p-0">
        {[0, 1, 2, 3, 4].map((row) => (
          <li className="flex items-center justify-between gap-4 border-t py-3.5" key={row}>
            <div className="grid gap-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-3 w-32" />
          </li>
        ))}
      </ol>
      <div className="flex items-center justify-between gap-3 border-t pt-4">
        <Skeleton className="h-4 w-32" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-16" />
        </div>
      </div>
    </AccountPanel>
  );
}
