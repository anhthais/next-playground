import type { AccountOverview as AccountOverviewModel } from '@/features/account/repository';

import { AccountPanel } from './account-panel';

export function AccountOverview({ overview }: { overview: AccountOverviewModel }) {
  return (
    <AccountPanel
      className="mx-auto grid w-full max-w-2xl justify-items-center gap-5 text-center"
      aria-labelledby="account-profile-heading"
    >
      <div
        className="grid size-12 place-items-center rounded-full bg-accent-soft text-primary"
        aria-hidden="true"
      >
        <span className="font-mono text-lg font-semibold">
          {overview.displayName.slice(0, 1).toUpperCase()}
        </span>
      </div>
      <div className="grid justify-items-center gap-1">
        <p className="eyebrow">Profile</p>
        <h2 id="account-profile-heading">{overview.displayName}</h2>
        <p className="m-0 text-sm text-muted-foreground">@{overview.slug}</p>
      </div>
      <div className="grid w-full grid-cols-2 gap-3">
        <div className="grid gap-1 rounded-xl border p-4">
          <span className="text-xs text-muted-foreground">Purchases</span>
          <strong className="text-xl">{overview.orderCount}</strong>
        </div>
        <div className="grid gap-1 rounded-xl border p-4">
          <span className="text-xs text-muted-foreground">Account type</span>
          <strong className="text-sm capitalize">{overview.role}</strong>
        </div>
      </div>
    </AccountPanel>
  );
}
