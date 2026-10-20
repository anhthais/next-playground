import { Skeleton } from '@/components/ui/skeleton';

import { AccountPanel } from '../../_components/account-panel';

export function ActivityPanelSkeleton() {
  return (
    <AccountPanel aria-busy="true">
      <Skeleton className="h-8 w-44" />
      {[0, 1, 2].map((row) => (
        <Skeleton
          className="h-14 w-full"
          key={row}
        />
      ))}
    </AccountPanel>
  );
}
