import type { AccountOverview as AccountOverviewModel } from '@/features/account/repository';

export function AccountOverview({ overview }: { overview: AccountOverviewModel }) {
  return (
    <section className="grid content-start gap-4 rounded-xl border bg-surface p-[clamp(1.25rem,3vw,2rem)] shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.04)] transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_0.8rem_1.8rem_rgb(var(--shadow)/0.08)] [&_h2]:m-0 [&_h2]:text-[clamp(1.5rem,3vw,2.25rem)] [&_h2]:tracking-[-0.045em]">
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
    </section>
  );
}
