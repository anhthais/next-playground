import { Suspense } from 'react';

import { getLatestMutationEvidence } from '@/features/labs/mutation-evidence';
import { verifySession } from '@/lib/auth/dal';

export default function MutationsLab() {
  return (
    <Suspense fallback={<p className="status-message">Loading mutation evidence…</p>}>
      <MutationEvidence />
    </Suspense>
  );
}

async function MutationEvidence() {
  const viewer = await verifySession();
  const evidence = viewer ? await getLatestMutationEvidence(viewer.id) : null;

  return (
    <section className="page-intro">
      <p className="eyebrow">Mutation evidence</p>
      <h1>Real receipt, redacted identifiers.</h1>
      {evidence ? (
        <dl className="grid gap-3 rounded-xl border bg-surface p-4 shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.035)] [&_h2]:m-0 [&_h2]:text-base [&_dl]:m-0 [&_dl]:grid [&_dl]:gap-2 [&_dl_div]:grid [&_dl_div]:grid-cols-[8rem_1fr] [&_dl_div]:gap-4 [&_dt]:font-mono [&_dt]:text-xs [&_dt]:text-faint [&_dd]:m-0 [&_dd]:[overflow-wrap:anywhere]">
          <div>
            <dt>Action</dt>
            <dd>{evidence.action}</dd>
          </div>
          <div>
            <dt>Outcome</dt>
            <dd>{evidence.outcome}</dd>
          </div>
          <div>
            <dt>Key fingerprint</dt>
            <dd>{evidence.keyFingerprint ?? 'none'}</dd>
          </div>
          <div>
            <dt>Affected entities</dt>
            <dd>{evidence.affectedEntities.join(', ') || 'none recorded'}</dd>
          </div>
          <div>
            <dt>Invalidated tags</dt>
            <dd>{evidence.invalidatedTags.join(', ') || 'none'}</dd>
          </div>
          <div>
            <dt>Request id</dt>
            <dd>{evidence.requestId ?? 'not recorded'}</dd>
          </div>
        </dl>
      ) : (
        <p className="status-message">No receipt for this demo user yet.</p>
      )}
    </section>
  );
}
