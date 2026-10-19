import { RuntimeStatus } from '@/app/labs/runtime/_components/runtime-status';
import { getRuntimeStatus } from '@/features/labs/request-lifecycle';
import { requireRole } from '@/lib/auth/dal';
import { serverEnv } from '@/lib/env/server';

export default function RuntimePage() {
  return (
    <Suspense fallback={<p className="status-message">Loading runtime evidence…</p>}>
      <RuntimeEvidence />
    </Suspense>
  );
}

async function RuntimeEvidence() {
  const viewer = await requireRole('admin');
  if (!serverEnv.LABS_ENABLED) {
    return <p className="status-message">Enable LABS_ENABLED=1 to access operations evidence.</p>;
  }

  const status = await getRuntimeStatus(viewer);

  return (
    <section className="page-intro">
      <p className="eyebrow">Runtime boundary</p>
      <h1>Inspect the process without exposing its environment.</h1>
      <p>
        This view reads live readiness and bounded telemetry. Secrets, connection strings, cookies,
        and raw payloads never enter the evidence model.
      </p>
      <RuntimeStatus status={status} />
    </section>
  );
}
import { Suspense } from 'react';
