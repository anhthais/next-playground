import { Skeleton } from '@/components/ui/skeleton';

import { AccountPanel } from './account-panel';

export function AccountPageSkeleton() {
  return (
    <AccountPanel aria-busy="true">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-24 w-full" />
    </AccountPanel>
  );
}
