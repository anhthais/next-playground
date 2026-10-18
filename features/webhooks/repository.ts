import 'server-only';

import { eq } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import { webhookEvents } from '@/lib/db/schema';

import type { CatalogWebhook } from './catalog-contract';

export type WebhookRegistration = 'conflict' | 'new' | 'replay';

export async function registerWebhookEvent(
  providerEventId: string,
  event: CatalogWebhook,
): Promise<WebhookRegistration> {
  return db.transaction(async (tx) => {
    const inserted = await tx
      .insert(webhookEvents)
      .values({
        providerEventId,
        type: event.type,
        productId: event.productId,
      })
      .onConflictDoNothing({ target: webhookEvents.providerEventId })
      .returning({ id: webhookEvents.id });

    if (inserted.length > 0) {
      return 'new';
    }

    const [existing] = await tx
      .select({ type: webhookEvents.type, productId: webhookEvents.productId })
      .from(webhookEvents)
      .where(eq(webhookEvents.providerEventId, providerEventId))
      .limit(1);

    if (!existing) {
      throw new Error('Webhook event registration could not be resolved.');
    }

    return existing.type === event.type && existing.productId === event.productId
      ? 'replay'
      : 'conflict';
  });
}

export async function markWebhookProcessed(providerEventId: string) {
  await db
    .update(webhookEvents)
    .set({ status: 'processed', processedAt: new Date(), errorCode: null })
    .where(eq(webhookEvents.providerEventId, providerEventId));
}
