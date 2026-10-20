import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';
import { AccountListPagination } from '@/features/account/components/account-list-pagination';
import type { ActivityItem } from '@/features/account/repository';

import { AccountPanel } from '../../_components/account-panel';

export function ActivityFeed({
  activity,
  page,
  pageSize,
  totalCount,
}: {
  activity: readonly ActivityItem[];
  page?: number;
  pageSize?: number;
  totalCount?: number;
}) {
  return (
    <AccountPanel className="w-full">
      <p className="eyebrow">Activity</p>
      <h2>Recent account activity</h2>
      {activity.length === 0 ? (
        <StatePanel
          tone="empty"
          title="No activity yet."
          description="Your account and checkout activity will appear here."
          actions={
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href="/search"
            >
              Browse products
            </Link>
          }
        />
      ) : (
        <>
          <ol className="m-0 grid list-none gap-0 p-0 [&_li]:flex [&_li]:items-center [&_li]:justify-between [&_li]:gap-4 [&_li]:border-t [&_li]:py-3.5 [&_li>div]:flex [&_li>div]:flex-col [&_li>div]:gap-1 [&_span]:text-xs [&_span]:text-muted-foreground [&_time]:text-xs [&_time]:text-muted-foreground">
            {activity.map((item) => (
              <li key={item.id}>
                <div>
                  <strong>{activityLabel(item.operation)}</strong>
                  <span>{item.outcome === 'success' ? 'Completed' : item.outcome}</span>
                </div>
                <time dateTime={item.createdAt.toISOString()}>
                  {item.createdAt.toLocaleString('en', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </time>
              </li>
            ))}
          </ol>
          {page !== undefined && pageSize !== undefined && totalCount !== undefined ? (
            <AccountListPagination
              label="Recent account activity"
              page={page}
              pageSize={pageSize}
              pathname="/account"
              queryKey="activityPage"
              totalCount={totalCount}
            />
          ) : null}
        </>
      )}
    </AccountPanel>
  );
}

function activityLabel(operation: string) {
  switch (operation) {
    case 'checkout.completed':
      return 'Order placed';
    case 'cart.updated':
      return 'Cart updated';
    default:
      return operation
        .replaceAll(/[._:]+/g, ' ')
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
  }
}
