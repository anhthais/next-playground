import { labPanelClassName } from '@/features/labs/components/lab-panel';
import type { RenderEvidence } from '@/features/labs/evidence';

export function EvidencePanel({ evidence }: { evidence: RenderEvidence }) {
  return (
    <section className={labPanelClassName}>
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
