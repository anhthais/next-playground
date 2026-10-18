import 'server-only';

import { db } from '@/lib/db/client';
import { runtimeEvents } from '@/lib/db/schema';
import { logEvent } from '@/lib/observability/logger';

export const runtimeEventKinds = [
  'cache.policy',
  'client.navigation',
  'database.outcome',
  'process.registered',
  'request.action',
  'request.deferred',
  'request.error',
  'request.received',
  'request.ready',
  'request.render',
  'response.sent',
  'webhook.catalog',
] as const;

export type RuntimeEventKind = (typeof runtimeEventKinds)[number];

const metadataKeys = new Set(['errorClass', 'navigationType', 'outcome', 'routeType', 'runtime']);

export interface RuntimeEventInput {
  kind: RuntimeEventKind;
  route?: string;
  requestId?: string;
  durationMs?: number;
  status?: number;
  metadata?: Readonly<Record<string, string | number | boolean | null | undefined>>;
}

function truncate(value: string | undefined, limit: number) {
  return value?.slice(0, limit);
}

function sanitizeMetadata(metadata: RuntimeEventInput['metadata']) {
  if (!metadata) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(metadata)
      .filter(([key, value]) => metadataKeys.has(key) && value !== undefined)
      .slice(0, 8)
      .map(([key, value]) => [key, typeof value === 'string' ? value.slice(0, 120) : value]),
  );
}

export async function recordRuntimeEvent(input: RuntimeEventInput): Promise<void> {
  try {
    await db.insert(runtimeEvents).values({
      kind: input.kind,
      route: truncate(input.route, 240),
      requestId: truncate(input.requestId, 64),
      durationMs:
        input.durationMs === undefined ? undefined : Math.max(0, Math.round(input.durationMs)),
      status: input.status,
      metadata: JSON.stringify(sanitizeMetadata(input.metadata)),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
  } catch (error) {
    // Telemetry persistence is deliberately best-effort and cannot fail a product request.
    logEvent({
      level: 'error',
      event: 'runtime_event.write_failed',
      errorClass: error instanceof Error ? error.name : 'UnknownError',
      outcome: 'ignored',
    });
  }
}
