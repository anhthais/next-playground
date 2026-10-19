import type { AccountOverview as AccountOverviewModel } from '@/features/account/repository';

export function AccountOverview({ overview }: { overview: AccountOverviewModel }) {
  return (
    <section className="account-panel">
      <p className="eyebrow">Profile</p>
      <h2>{overview.displayName}</h2>
      <dl className="account-facts">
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
    </section>
  );
}
