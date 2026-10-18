import { type NextRequest, NextResponse } from 'next/server';

import { normalizeRequestId, REQUEST_ID_HEADER } from '@/lib/observability/request-id';

const sessionCookieName = 'northstar:session';

export function proxy(request: NextRequest) {
  const requestId = normalizeRequestId(request.headers.get(REQUEST_ID_HEADER));
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(REQUEST_ID_HEADER, requestId);
  requestHeaders.set('x-pathname', request.nextUrl.pathname);

  const protectedRoute = /^\/(account|orders|studio)(?:\/|$)/.test(request.nextUrl.pathname);
  let response: NextResponse;

  if (protectedRoute && !request.cookies.has(sessionCookieName)) {
    const url = new URL('/', request.url);
    url.searchParams.set('sign-in', 'required');
    response = NextResponse.redirect(url);
  } else {
    response = NextResponse.next({ request: { headers: requestHeaders } });
  }

  response.headers.set(REQUEST_ID_HEADER, requestId);

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
