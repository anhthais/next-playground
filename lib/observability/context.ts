import 'server-only';

import { headers } from 'next/headers';

import { normalizeRequestId, REQUEST_ID_HEADER } from './request-id';

export interface RequestContext {
  path?: string;
  requestId: string;
}

export async function getRequestContext(): Promise<RequestContext> {
  const requestHeaders = await headers();

  return {
    path: requestHeaders.get('x-pathname') ?? undefined,
    requestId: normalizeRequestId(requestHeaders.get(REQUEST_ID_HEADER)),
  };
}
