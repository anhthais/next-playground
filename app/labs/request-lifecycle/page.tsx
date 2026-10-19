import { headers } from 'next/headers';
import { Suspense } from 'react';

import { RequestTimeline } from '@/app/labs/request-lifecycle/_components/request-timeline';
import { getRequestTimeline } from '@/features/labs/request-lifecycle';
import { requireRole } from '@/lib/auth/dal';
import { serverEnv } from '@/lib/env/server';
import { REQUEST_ID_HEADER } from '@/lib/observability/request-id';
import { recordRuntimeEvent } from '@/lib/observability/runtime-events';

export default function RequestLifecyclePage({
  searchParams,
}: {
  searchParams: Promise<{ requestId?: string }>;
}) {
  return (
    <Suspense fallback={<p className="status-message">Loading request evidence…</p>}>
      <RequestLifecycleEvidence searchParams={searchParams} />
    </Suspense>
  );
}

async function RequestLifecycleEvidence({
  searchParams,
}: {
  searchParams: Promise<{ requestId?: string }>;
}) {
  const viewer = await requireRole('admin');
  if (!serverEnv.LABS_ENABLED) {
    return <p className="status-message">Enable LABS_ENABLED=1 to access operations evidence.</p>;
  }

  const query = await searchParams;
  const currentRequestId = (await headers()).get(REQUEST_ID_HEADER) ?? '';
  const requestId = query.requestId?.slice(0, 64) || currentRequestId;

  if (!query.requestId && currentRequestId) {
    await recordRuntimeEvent({
      kind: 'request.render',
      route: '/labs/request-lifecycle',
      requestId: currentRequestId,
      metadata: { outcome: 'rendered' },
    });
  }

  const events = requestId ? await getRequestTimeline(requestId, viewer) : [];

  return (
    <section className="page-intro">
      <p className="eyebrow">Request lifecycle</p>
      <h1>Follow one correlation id across real runtime evidence.</h1>
      <p>
        Pass <code>?requestId=&lt;id&gt;</code> from a response header, structured log, or mutation
        receipt. The timeline shows only persisted server events—no fabricated client timer.
      </p>
      <p className="status-message">
        Inspecting <code>{requestId || 'no request selected'}</code>
      </p>
      <RequestTimeline events={events} />
    </section>
  );
}
