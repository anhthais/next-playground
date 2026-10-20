# Commerce Runtime critical smoke verification

## Docker-backed transaction check

With the Docker PostgreSQL service running, the local migration completed and
created `carts_user_unique`. A temporary pair of shoppers was each given a
one-unit cart against the same one-unit product. Their checkout calls were
started concurrently through `checkoutCart`.

| Check                           | Observed result                                                                     |
| ------------------------------- | ----------------------------------------------------------------------------------- |
| Concurrent final-stock checkout | One `success`, one `stock-conflict`                                                 |
| Inventory after both requests   | `0`                                                                                 |
| Orders created                  | `1`                                                                                 |
| Exact idempotency replay        | Returned the original order id                                                      |
| Smoke cleanup                   | Temporary users, carts, receipts, and order rows removed; seeded inventory restored |

## Browser checklist

- Switch to the demo shopper, add/update/remove a cart line, then reload `/cart`.
- Checkout the cart; repeat the same idempotency key and confirm one order.
- Open another shopper's order URL and confirm the not-found route.
- Switch to admin, update a product and inventory through Studio, then inspect `/labs/caching`.
- Inspect `/labs/mutations`; it must show no raw session token or idempotency key.
