import 'server-only';

import { sql } from 'drizzle-orm';

import { db } from '@/lib/db/client';

export type ReadinessResult =
  | { status: 'ready'; durationMs: number }
  | { status: 'unready'; durationMs: number; reason: 'database_error' | 'timeout' };

export async function checkDatabaseReadiness(timeoutMs: number): Promise<ReadinessResult> {
  const startedAt = performance.now();
  let timeout: ReturnType<typeof setTimeout> | undefined;

  try {
    const outcome = await Promise.race([
      db.execute(sql`select 1`).then(() => 'ready' as const),
      new Promise<'timeout'>((resolve) => {
        timeout = setTimeout(() => resolve('timeout'), timeoutMs);
      }),
    ]);

    return outcome === 'ready'
      ? { status: 'ready', durationMs: Math.round(performance.now() - startedAt) }
      : {
          status: 'unready',
          durationMs: Math.round(performance.now() - startedAt),
          reason: 'timeout',
        };
  } catch {
    return {
      status: 'unready',
      durationMs: Math.round(performance.now() - startedAt),
      reason: 'database_error',
    };
  } finally {
    if (timeout) {
      clearTimeout(timeout);
    }
  }
}
