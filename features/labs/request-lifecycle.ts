import 'server-only';

import { asc, desc, eq } from 'drizzle-orm';

import type { Viewer } from '@/lib/auth/types';
import { db } from '@/lib/db/client';
import { runtimeEvents } from '@/lib/db/schema';
import { serverEnv } from '@/lib/env/server';
import { checkDatabaseReadiness } from '@/lib/observability/readiness';

export interface RuntimeEventView {
  id: string;
  kind: string;
  route: string | null;
  requestId: string | null;
  durationMs: number | null;
  status: number | null;
  metadata: Readonly<Record<string, unknown>>;
  createdAt: Date;
}

export interface RuntimeStatus {
  build: string;
  node: string;
  labsEnabled: boolean;
  database: 'ready' | 'unready';
  cacheScope: string;
  latestEvents: readonly RuntimeEventView[];
}

function requireOperationsAccess(viewer: Viewer) {
  if (!serverEnv.LABS_ENABLED || viewer.role !== 'admin') {
    throw new Error('Operations evidence is available only to an admin when labs are enabled.');
  }
}

function parseMetadata(value: string): Readonly<Record<string, unknown>> {
  try {
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

function mapEvent(row: typeof runtimeEvents.$inferSelect): RuntimeEventView {
  return { ...row, metadata: parseMetadata(row.metadata) };
}

export async function getRequestTimeline(
  requestId: string,
  viewer: Viewer,
): Promise<readonly RuntimeEventView[]> {
  requireOperationsAccess(viewer);

  const rows = await db
    .select()
    .from(runtimeEvents)
    .where(eq(runtimeEvents.requestId, requestId.slice(0, 64)))
    .orderBy(asc(runtimeEvents.createdAt))
    .limit(100);

  return rows.map(mapEvent);
}

export async function getRuntimeStatus(viewer: Viewer): Promise<RuntimeStatus> {
  requireOperationsAccess(viewer);

  const [readiness, events] = await Promise.all([
    checkDatabaseReadiness(1_500),
    db.select().from(runtimeEvents).orderBy(desc(runtimeEvents.createdAt)).limit(12),
  ]);

  return {
    build: serverEnv.APP_VERSION,
    node: process.version,
    labsEnabled: serverEnv.LABS_ENABLED,
    database: readiness.status,
    cacheScope: 'Process-local default cache; no shared cache handler is configured.',
    latestEvents: events.map(mapEvent),
  };
}
