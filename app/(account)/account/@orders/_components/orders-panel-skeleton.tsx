import { Skeleton } from '@/components/ui/skeleton';

import { AccountPanel } from '../../_components/account-panel';

export function OrdersPanelSkeleton() {
  return (
    <AccountPanel
      aria-busy="true"
      className="col-span-full row-start-2 max-[760px]:col-auto max-[760px]:row-auto"
    >
      <Skeleton className="h-8 w-52" />
      {[0, 1, 2].map((row) => (
        <Skeleton
          className="h-16 w-full"
          key={row}
        />
      ))}
    </AccountPanel>
  );
}
