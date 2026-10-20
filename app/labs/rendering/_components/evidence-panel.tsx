import type { RenderEvidence } from '@/features/labs/evidence';

export function EvidencePanel({ evidence }: { evidence: RenderEvidence }) {
  return (
    <section className="grid gap-3 rounded-xl border bg-surface p-4 shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.035)] [&_h2]:m-0 [&_h2]:text-base [&_dl]:m-0 [&_dl]:grid [&_dl]:gap-2 [&_dl_div]:grid [&_dl_div]:grid-cols-[8rem_1fr] [&_dl_div]:gap-4 [&_dt]:font-mono [&_dt]:text-xs [&_dt]:text-faint [&_dd]:m-0 [&_dd]:[overflow-wrap:anywhere]">
      <h2>Server evidence</h2>
      <dl>
        <div>
          <dt>Request</dt>
          <dd>{evidence.requestId}</dd>
        </div>
        <div>
          <dt>Shell</dt>
          <dd>{evidence.shellAt}</dd>
        </div>
        {evidence.reviewsAt ? (
          <div>
            <dt>Reviews</dt>
            <dd>{evidence.reviewsAt}</dd>
          </div>
        ) : null}
        {evidence.recommendationsAt ? (
          <div>
            <dt>Recommendations</dt>
            <dd>{evidence.recommendationsAt}</dd>
          </div>
        ) : null}
        <div>
          <dt>Scenario</dt>
          <dd>{evidence.scenario ?? 'normal'}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{evidence.status}</dd>
        </div>
      </dl>
    </section>
  );
}
