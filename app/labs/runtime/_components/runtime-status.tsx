import type { RuntimeStatus as RuntimeStatusModel } from '@/features/labs/request-lifecycle';

export function RuntimeStatus({ status }: { status: RuntimeStatusModel }) {
  return (
    <>
      <dl className="evidence-panel">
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

      <section className="implementation-map">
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
