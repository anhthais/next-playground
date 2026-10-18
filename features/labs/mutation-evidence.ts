import 'server-only';

import { createHash } from 'node:crypto';

import { desc, eq } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import { mutationReceipts } from '@/lib/db/schema';

export interface MutationEvidence {
  action: string;
  outcome: string;
  entityId: string | null;
  keyFingerprint: string | null;
  affectedEntities: readonly string[];
  invalidatedTags: readonly string[];
  requestId: string | null;
  createdAt: Date;
}

export async function getLatestMutationEvidence(
  viewerId: string,
): Promise<MutationEvidence | null> {
  const [receipt] = await db
    .select()
    .from(mutationReceipts)
    .where(eq(mutationReceipts.userId, viewerId))
    .orderBy(desc(mutationReceipts.createdAt))
    .limit(1);
  if (!receipt) {
    return null;
  }
  let metadata: { affectedEntities?: string[]; invalidatedTags?: string[]; requestId?: string } =
    {};
  try {
    metadata = JSON.parse(receipt.metadata) as typeof metadata;
  } catch {
    // Old receipts may predate structured evidence. Keep the lab readable.
  }

  return {
    action: receipt.operation,
    outcome: receipt.outcome,
    entityId: receipt.entityId,
    keyFingerprint: receipt.idempotencyKeyHash
      ? createHash('sha256').update(receipt.idempotencyKeyHash).digest('hex').slice(0, 12)
      : null,
    affectedEntities: metadata.affectedEntities ?? [],
    invalidatedTags: metadata.invalidatedTags ?? [],
    requestId: metadata.requestId ?? null,
    createdAt: receipt.createdAt,
  };
}
