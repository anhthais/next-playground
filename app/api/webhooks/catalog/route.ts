import { revalidateTag } from 'next/cache';
import { after, NextResponse } from 'next/server';

import { catalogWebhookSchema } from '@/features/webhooks/catalog-contract';
import { markWebhookProcessed, registerWebhookEvent } from '@/features/webhooks/repository';
import { verifyWebhookSignature } from '@/features/webhooks/signature';
import { catalogTag, productTag } from '@/lib/cache/tags';
import { serverEnv } from '@/lib/env/server';
import { getRequestContext } from '@/lib/observability/context';
import { recordRuntimeEvent } from '@/lib/observability/runtime-events';

const MAX_BODY_BYTES = 64 * 1_024;
const EVENT_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/;

function response(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return response('unsupported_media_type', 415);
  }

  const declaredLength = Number(request.headers.get('content-length') ?? '0');
  if (declaredLength > MAX_BODY_BYTES) {
    return response('payload_too_large', 413);
  }

  const rawBody = new Uint8Array(await request.arrayBuffer());
  if (rawBody.byteLength > MAX_BODY_BYTES) {
    return response('payload_too_large', 413);
  }

  const timestamp = request.headers.get('x-northstar-timestamp');
  const signature = request.headers.get('x-northstar-signature');
  const eventId = request.headers.get('x-northstar-event-id');
  if (!timestamp || !signature || !eventId || !EVENT_ID_PATTERN.test(eventId)) {
    return response('malformed_headers', 400);
  }

  const verification = verifyWebhookSignature({
    rawBody,
    timestamp,
    signature,
    secret: serverEnv.CATALOG_WEBHOOK_SECRET,
    now: new Date(),
  });
  if (!verification.valid) {
    return response(verification.reason, verification.reason === 'stale_timestamp' ? 408 : 401);
  }

  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder().decode(rawBody));
  } catch {
    return response('malformed_json', 400);
  }

  const event = catalogWebhookSchema.safeParse(body);
  if (!event.success) {
    return response('invalid_event', 422);
  }

  const registration = await registerWebhookEvent(eventId, event.data);
  if (registration === 'conflict') {
    return response('event_id_conflict', 409);
  }
  if (registration === 'replay') {
    return NextResponse.json({ status: 'accepted', replay: true }, { status: 202 });
  }

  revalidateTag(productTag(event.data.productId), 'max');
  revalidateTag(catalogTag, 'max');
  await markWebhookProcessed(eventId);

  const { requestId } = await getRequestContext();
  after(() =>
    recordRuntimeEvent({
      kind: 'webhook.catalog',
      route: '/api/webhooks/catalog',
      requestId,
      status: 202,
      metadata: { outcome: 'processed' },
    }),
  );

  return NextResponse.json({ status: 'accepted', replay: false }, { status: 202 });
}
