# Catalog webhook verification

The catalog webhook accepts HMAC-SHA256 signatures over the exact bytes in `<timestamp>.<raw-body>`. The probe matrix covers valid delivery, invalid signature, stale timestamp, malformed JSON, payloads over 64 KiB, exact replay, and conflicting event-id reuse.

Run migrations, save a payload to a file, and sign it without reserializing the body:

```sh
pnpm db:migrate
pnpm webhook:sign --file ./webhook.json --timestamp <unix>
```

Send the file with `Content-Type: application/json` and the returned `x-northstar-timestamp` and `x-northstar-signature`, plus a unique `x-northstar-event-id`. Expected results:

| Probe                                          | Expected                                                       |
| ---------------------------------------------- | -------------------------------------------------------------- |
| Valid `product.updated` or `inventory.updated` | `202`, one processed row, product and catalog tags revalidated |
| Wrong signature                                | `401 invalid_signature`, no row/effect                         |
| Timestamp outside five minutes                 | `408 stale_timestamp`, no row/effect                           |
| Malformed JSON                                 | `400 malformed_json`, no row/effect                            |
| Declared or actual body over 64 KiB            | `413 payload_too_large`, no row/effect                         |
| Exact event-id replay                          | `202` with `replay: true`, no repeated effect                  |
| Event-id reused with different payload         | `409 event_id_conflict`, no repeated effect                    |

Only event id, type, product id, timestamps, processing status, and bounded error code are persisted. Raw bodies and secrets are never logged.
