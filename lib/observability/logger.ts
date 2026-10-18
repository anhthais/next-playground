import 'server-only';

import { getRequestContext } from './context';

type LogLevel = 'debug' | 'error' | 'info' | 'warn';

export interface SafeLogFields {
  cachePolicy?: string;
  durationMs?: number;
  entityId?: string;
  entityType?: string;
  errorClass?: string;
  method?: string;
  outcome?: string;
  requestId?: string;
  role?: string;
  route?: string;
  status?: number;
}

export interface LogEvent extends SafeLogFields {
  event: string;
  level?: LogLevel;
}

export function logEvent({ level = 'info', ...event }: LogEvent): void {
  const record = {
    timestamp: new Date().toISOString(),
    level,
    ...event,
  };

  const line = JSON.stringify(record);

  if (level === 'error') {
    console.error(line);
  } else if (level === 'warn') {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export async function withObservedOperation<T>(
  name: string,
  operation: () => Promise<T>,
  fields: SafeLogFields = {},
): Promise<T> {
  const context = fields.requestId ? null : await getRequestContext();
  const startedAt = performance.now();

  try {
    const result = await operation();

    logEvent({
      ...fields,
      durationMs: Math.round(performance.now() - startedAt),
      event: name,
      outcome: fields.outcome ?? 'success',
      requestId: fields.requestId ?? context?.requestId,
      route: fields.route ?? context?.path,
    });

    return result;
  } catch (error) {
    logEvent({
      ...fields,
      durationMs: Math.round(performance.now() - startedAt),
      errorClass: error instanceof Error ? error.name : 'UnknownError',
      event: name,
      level: 'error',
      outcome: 'failure',
      requestId: fields.requestId ?? context?.requestId,
      route: fields.route ?? context?.path,
    });

    throw error;
  }
}
