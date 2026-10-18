import { createRoutingEvidence, type RoutingEvidence } from '../routing-evidence';

export async function RoutingProbe({
  evidence: input,
}: {
  evidence: Omit<RoutingEvidence, 'requestId'>;
}) {
  const evidence = await createRoutingEvidence(input);

  return (
    <details className="routing-probe">
      <summary>Routing evidence</summary>
      <dl>
        <div>
          <dt>Presentation</dt>
          <dd>{evidence.presentation}</dd>
        </div>
        <div>
          <dt>Navigation</dt>
          <dd>{evidence.navigationHint}</dd>
        </div>
        <div>
          <dt>Data policy</dt>
          <dd>{evidence.dataPolicy}</dd>
        </div>
        <div>
          <dt>Slots</dt>
          <dd>{evidence.matchedSlots.join(', ') || 'none'}</dd>
        </div>
        <div>
          <dt>Request</dt>
          <dd>{evidence.requestId}</dd>
        </div>
      </dl>
    </details>
  );
}
