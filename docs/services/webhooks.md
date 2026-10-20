# Catalog webhook service

## Overview

The catalog webhook service accepts bounded external product and inventory events, verifies authenticity against the exact raw body, prevents replay, and invalidates public catalog caches.

## Features

- HMAC signature verification over raw bytes
- Timestamp freshness enforcement
- Request-size and schema validation
- Durable provider event registration
- Exact replay acknowledgement and conflicting replay rejection
- Stale-while-revalidate catalog tag invalidation

## Flow

`app/api/webhooks/catalog/route.ts` validates headers and body bounds before parsing. `features/webhooks` owns signature verification, schema contracts, idempotent event registration, and processing state. Successful durable processing calls `revalidateTag(..., 'max')`.

## Practices

- Verify exact bytes before JSON parsing or normalization.
- Reject stale timestamps and payloads above the configured bound.
- Treat event id reuse with a different payload as a conflict.
- Persist safe event metadata only; never store or log secrets or raw bodies.
- Invalidate caches only after durable replay registration.

## Verification

See [catalog webhook verification](../verification/catalog-webhook.md).

## Todo

- Add provider-specific key rotation when multiple signing keys are required.
- Add dead-letter processing if webhook side effects expand beyond cache invalidation.
