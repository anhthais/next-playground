import 'server-only';

import { desc } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import { runtimeEvents } from '@/lib/db/schema';

export async function getRecentRuntimeEvents(limit = 20) {
  return db
    .select({
      id: runtimeEvents.id,
      kind: runtimeEvents.kind,
      route: runtimeEvents.route,
      requestId: runtimeEvents.requestId,
      durationMs: runtimeEvents.durationMs,
      status: runtimeEvents.status,
      metadata: runtimeEvents.metadata,
      createdAt: runtimeEvents.createdAt,
    })
    .from(runtimeEvents)
    .orderBy(desc(runtimeEvents.createdAt))
    .limit(Math.min(Math.max(limit, 1), 50));
}
