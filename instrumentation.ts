import type { Instrumentation } from 'next';

export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') {
    return;
  }

  const [{ logEvent }, { recordRuntimeEvent }] = await Promise.all([
    import('@/lib/observability/logger'),
    import('@/lib/observability/runtime-events'),
  ]);

  logEvent({
    level: 'info',
    event: 'process.registered',
    outcome: 'ready',
  });

  await recordRuntimeEvent({
    kind: 'process.registered',
    metadata: { runtime: process.env.NEXT_RUNTIME ?? 'nodejs' },
  });
}

export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') {
    return;
  }

  const { recordRuntimeEvent } = await import('@/lib/observability/runtime-events');
  const requestIdHeader = request.headers['x-request-id'];
  const requestId = Array.isArray(requestIdHeader) ? requestIdHeader[0] : requestIdHeader;

  await recordRuntimeEvent({
    kind: 'request.error',
    route: context.routePath,
    requestId,
    metadata: {
      errorClass: error instanceof Error ? error.name : 'UnknownError',
      routeType: context.routeType,
    },
  });
};
