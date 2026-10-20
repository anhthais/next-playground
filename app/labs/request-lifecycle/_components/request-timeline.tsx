import type { RuntimeEventView } from '@/features/labs/request-lifecycle';

export function RequestTimeline({ events }: { events: readonly RuntimeEventView[] }) {
  if (events.length === 0) {
    return <p className="status-message">No persisted events match this request id.</p>;
  }

  return (
    <ol className="m-0 mt-4 grid list-none gap-0 p-0 [&_li]:relative [&_li]:grid [&_li]:grid-cols-[minmax(10rem,13rem)_1fr] [&_li]:gap-3 [&_li]:border-l [&_li]:pb-5 [&_li]:pl-4 max-[640px]:[&_li]:grid-cols-1 [&_li]:before:absolute [&_li]:before:left-[-0.28rem] [&_li]:before:top-[0.35rem] [&_li]:before:size-2 [&_li]:before:rounded-full [&_li]:before:bg-primary [&_li]:before:content-[''] [&_p]:mt-1 [&_p]:mb-0 [&_p]:text-muted-foreground [&_time]:font-mono [&_time]:text-xs [&_time]:text-muted-foreground">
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
