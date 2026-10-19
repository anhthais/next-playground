import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';
import type { ActivityItem } from '@/features/account/repository';

export function ActivityFeed({ activity }: { activity: readonly ActivityItem[] }) {
  return (
    <section className="account-panel">
      <p className="eyebrow">Activity</p>
      <h2>Recent mutations</h2>
      {activity.length === 0 ? (
        <StatePanel
          tone="empty"
          title="No activity yet."
          description="Actions from this demo account will appear here."
          actions={
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href="/labs"
            >
              Explore the labs
            </Link>
          }
        />
      ) : (
        <ol className="activity-list">
          {activity.map((item) => (
            <li key={item.id}>
              <div>
                <strong>{item.operation.replaceAll(':', ' · ')}</strong>
                <span>{item.outcome}</span>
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
      )}
    </section>
  );
}
