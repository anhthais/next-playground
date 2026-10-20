import type { RuntimeStatus as RuntimeStatusModel } from '@/features/labs/request-lifecycle';

export function RuntimeStatus({ status }: { status: RuntimeStatusModel }) {
  return (
    <>
      <dl className="grid gap-3 rounded-xl border bg-surface p-4 shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.035)] [&_h2]:m-0 [&_h2]:text-base [&_dl]:m-0 [&_dl]:grid [&_dl]:gap-2 [&_dl_div]:grid [&_dl_div]:grid-cols-[8rem_1fr] [&_dl_div]:gap-4 [&_dt]:font-mono [&_dt]:text-xs [&_dt]:text-faint [&_dd]:m-0 [&_dd]:[overflow-wrap:anywhere]">
        <div>
          <dt>Build</dt>
          <dd>{status.build}</dd>
        </div>
        <div>
          <dt>Node runtime</dt>
          <dd>{status.node}</dd>
        </div>
        <div>
          <dt>Database</dt>
          <dd>{status.database}</dd>
        </div>
        <div>
          <dt>Labs</dt>
          <dd>{status.labsEnabled ? 'enabled' : 'disabled'}</dd>
        </div>
        <div>
          <dt>Cache scope</dt>
          <dd>{status.cacheScope}</dd>
        </div>
      </dl>

      <section className="grid gap-3 rounded-xl border bg-surface p-4 shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.035)] [&_h2]:m-0 [&_h2]:text-base [&_ul]:m-0 [&_ul]:grid [&_ul]:gap-2 [&_ul]:pl-5 [&_ul]:text-muted-foreground">
        <h2>Latest safe runtime events</h2>
        <ul>
          {status.latestEvents.map((event) => (
            <li key={event.id}>
              <code>
                {event.createdAt.toISOString()} · {event.kind} · {event.route ?? 'process'}
              </code>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
