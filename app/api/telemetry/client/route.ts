import { NextResponse } from 'next/server';
import { z } from 'zod';

import { getRequestContext } from '@/lib/observability/context';
import { recordRuntimeEvent } from '@/lib/observability/runtime-events';

const MAX_BODY_BYTES = 2_048;

const clientEventSchema = z
  .object({
    kind: z.literal('client.navigation'),
    route: z.string().startsWith('/').max(240),
    durationMs: z.number().finite().nonnegative().max(120_000),
    metadata: z
      .object({
        navigationType: z.enum(['push', 'replace', 'traverse']),
      })
      .strict(),
  })
  .strict();

export async function POST(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return NextResponse.json({ error: 'unsupported_media_type' }, { status: 415 });
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'payload_too_large' }, { status: 413 });
  }

  const requestOrigin = new URL(request.url).origin;
  const origin = request.headers.get('origin');
  const fetchSite = request.headers.get('sec-fetch-site');
  if (
    (origin && origin !== requestOrigin) ||
    (fetchSite && !['same-origin', 'same-site'].includes(fetchSite))
  ) {
    return NextResponse.json({ error: 'cross_origin' }, { status: 403 });
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'payload_too_large' }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const result = clientEventSchema.safeParse(json);
  if (!result.success) {
    return NextResponse.json({ error: 'invalid_event' }, { status: 400 });
  }

  const context = await getRequestContext();
  await recordRuntimeEvent({
    ...result.data,
    requestId: context.requestId,
  });

  return new NextResponse(null, { status: 204 });
}
