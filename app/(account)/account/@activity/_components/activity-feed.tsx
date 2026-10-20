import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';
import type { ActivityItem } from '@/features/account/repository';

export function ActivityFeed({ activity }: { activity: readonly ActivityItem[] }) {
  return (
    <section className="grid content-start gap-4 rounded-xl border bg-surface p-[clamp(1.25rem,3vw,2rem)] shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.04)] transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_0.8rem_1.8rem_rgb(var(--shadow)/0.08)] [&_h2]:m-0 [&_h2]:text-[clamp(1.5rem,3vw,2.25rem)] [&_h2]:tracking-[-0.045em]">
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
        <ol className="m-0 grid list-none gap-0 p-0 [&_li]:flex [&_li]:items-center [&_li]:justify-between [&_li]:gap-4 [&_li]:border-t [&_li]:py-3.5 [&_li>div]:flex [&_li>div]:flex-col [&_li>div]:gap-1 [&_span]:text-xs [&_span]:text-muted-foreground [&_time]:text-xs [&_time]:text-muted-foreground">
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
