import type { AccountOverview as AccountOverviewModel } from '@/features/account/repository';

import { AccountPanel } from './account-panel';

export function AccountOverview({ overview }: { overview: AccountOverviewModel }) {
  return (
    <AccountPanel>
      <p className="eyebrow">Profile</p>
      <h2>{overview.displayName}</h2>
      <dl className="m-0 grid gap-3 [&_div]:flex [&_div]:justify-between [&_div]:gap-4 [&_div]:border-t [&_div]:pt-3 [&_dt]:text-xs [&_dt]:text-muted-foreground [&_dd]:m-0 [&_dd]:font-mono [&_dd]:text-xs">
        <div>
          <dt>Identity</dt>
          <dd>{overview.slug}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{overview.role}</dd>
        </div>
        <div>
          <dt>Orders</dt>
          <dd>{overview.orderCount}</dd>
        </div>
      </dl>
    </AccountPanel>
  );
}
