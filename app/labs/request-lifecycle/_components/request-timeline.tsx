import type { RuntimeEventView } from '@/features/labs/request-lifecycle';

export function RequestTimeline({ events }: { events: readonly RuntimeEventView[] }) {
  if (events.length === 0) {
    return <p className="status-message">No persisted events match this request id.</p>;
  }

  return (
    <ol className="request-timeline">
      {events.map((event) => (
        <li key={event.id}>
          <time dateTime={event.createdAt.toISOString()}>{event.createdAt.toISOString()}</time>
          <div>
            <strong>{event.kind}</strong>
            <p>
              {event.route ?? 'process'}
              {event.status ? ` · HTTP ${event.status}` : ''}
              {event.durationMs !== null ? ` · ${event.durationMs} ms` : ''}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
