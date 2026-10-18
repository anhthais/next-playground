import { after, NextResponse } from 'next/server';

import { getRequestContext } from '@/lib/observability/context';
import { checkDatabaseReadiness } from '@/lib/observability/readiness';
import { recordRuntimeEvent } from '@/lib/observability/runtime-events';

const READINESS_TIMEOUT_MS = 1_500;

export async function GET() {
  const [{ requestId }, readiness] = await Promise.all([
    getRequestContext(),
    checkDatabaseReadiness(READINESS_TIMEOUT_MS),
  ]);
  const ready = readiness.status === 'ready';

  after(() =>
    recordRuntimeEvent({
      kind: 'request.ready',
      route: '/api/ready',
      requestId,
      durationMs: readiness.durationMs,
      status: ready ? 200 : 503,
      metadata: { outcome: ready ? 'ready' : readiness.reason },
    }),
  );

  return NextResponse.json(ready ? { status: 'ready' } : { status: 'unready', requestId }, {
    status: ready ? 200 : 503,
    headers: { 'cache-control': 'no-store' },
  });
}
