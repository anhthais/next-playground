import 'server-only';

import { randomUUID } from 'node:crypto';

import { connection } from 'next/server';

export interface RoutingEvidence {
  dataPolicy: 'public-cached' | 'preview-uncached';
  matchedSlots: readonly string[];
  navigationHint: 'hard' | 'soft-expected';
  presentation: 'full-page' | 'quick-view' | 'parallel-account';
  preview: boolean;
  requestId: string;
}

export async function createRoutingEvidence(
  evidence: Omit<RoutingEvidence, 'requestId'>,
): Promise<RoutingEvidence> {
  // Request IDs are meaningful only after the prerender phase has yielded to a live request.
  await connection();

  return {
    ...evidence,
    requestId: randomUUID(),
  };
}
