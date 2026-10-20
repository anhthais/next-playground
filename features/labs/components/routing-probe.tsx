import { createRoutingEvidence, type RoutingEvidence } from '../routing-evidence';

export async function RoutingProbe({
  evidence: input,
}: {
  evidence: Omit<RoutingEvidence, 'requestId'>;
}) {
  const evidence = await createRoutingEvidence(input);

  return (
    <details className="rounded-xl border bg-surface-subtle p-4 transition-colors duration-200 hover:border-line-strong [&_summary]:cursor-pointer [&_summary]:font-semibold [&_dl]:mt-4 [&_dl]:mb-0 [&_dl]:grid [&_dl]:gap-2 [&_dl_div]:grid [&_dl_div]:grid-cols-[8rem_1fr] [&_dl_div]:gap-4 [&_dt]:font-mono [&_dt]:text-xs [&_dt]:text-muted-foreground [&_dd]:m-0 [&_dd]:[overflow-wrap:anywhere]">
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
