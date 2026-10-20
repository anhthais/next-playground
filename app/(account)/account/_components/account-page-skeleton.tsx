import { Skeleton } from '@/components/ui/skeleton';

import { AccountPanel } from './account-panel';

export function AccountPageSkeleton() {
  return (
    <AccountPanel aria-busy="true" className="mx-auto grid w-full max-w-2xl justify-items-center gap-5 text-center">
      <Skeleton className="size-12 rounded-full" />
      <div className="grid justify-items-center gap-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-28" />
      </div>
      <div className="grid w-full grid-cols-2 gap-3">
        <div className="grid justify-items-center gap-2 rounded-xl border p-4">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-6 w-8" />
        </div>
        <div className="grid justify-items-center gap-2 rounded-xl border p-4">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-5 w-16" />
        </div>
      </div>
    </AccountPanel>
  );
}
