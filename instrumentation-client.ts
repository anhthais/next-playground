import type { RouterTransitionStartEvent, RouterTransitionType } from 'next';

interface ClientNavigationEvent {
  kind: 'client.navigation';
  route: string;
  durationMs: number;
  metadata: {
    navigationType: RouterTransitionType;
  };
}

function sendNavigationEvent(event: ClientNavigationEvent) {
  const body = JSON.stringify(event);

  if (
    navigator.sendBeacon('/api/telemetry/client', new Blob([body], { type: 'application/json' }))
  ) {
    return;
  }

  void fetch('/api/telemetry/client', {
    method: 'POST',
    body,
    headers: { 'content-type': 'application/json' },
    keepalive: true,
  });
}

export function onRouterTransitionStart(
  url: string,
  navigationType: RouterTransitionType,
  event: RouterTransitionStartEvent,
) {
  const mark = `northstar-navigation-${event.id}`;
  performance.mark(mark);

  // Two animation frames approximate the first painted frame after the router commits.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const durationMs = Math.max(0, performance.now() - event.timestamp);

      sendNavigationEvent({
        kind: 'client.navigation',
        route: new URL(url, window.location.origin).pathname.slice(0, 240),
        durationMs,
        metadata: { navigationType },
      });

      performance.clearMarks(mark);
    });
  });
}
