# Commerce Runtime — Scoped Specification

**Parent:** [Commerce Systems Lab](./2026-10-10-commerce-systems-lab-program.md)
**Depends on:** [Foundation and Catalog](./2026-10-10-foundation-catalog.md)
**Outcome:** Durable cart, transactional checkout, order history, and an admin
studio that demonstrates real mutations, concurrency, and cache consistency.

## User flows

- A shopper adds, changes, and removes cart items with optimistic feedback.
- The cart survives reloads through an HTTP-only signed session identifier.
- Checkout validates current prices and locks inventory before creating an
  order; duplicate submissions return the original result.
- A shopper sees their own order history and cannot access another user's order.
- An administrator edits product copy, publication status, price, and stock in
  Studio and sees intentional cache refresh behavior on the storefront.

## Architecture

Server Actions are the primary mutation boundary for browser forms. Each action
parses a typed payload, authenticates the caller, authorizes the resource,
performs one transaction, records an auditable outcome, invalidates the
smallest cache tag set, and returns a discriminated result suitable for React
19 form state.

Cart presentation uses `useOptimistic` only for pending visual state. The
database remains authoritative, and a failed action reconciles to server data
with a visible field or form error. No cart quantity is stored exclusively in
a client store.

## Data model in this slice

Add `carts`, `cart_items`, `orders`, `order_items`, and `mutation_receipts`.
Cart-item uniqueness is `(cart_id, product_id)`. Checkout accepts an
idempotency key unique per cart and operation. Order items snapshot product
name, unit price, currency, and quantity so later catalog edits do not rewrite
history.

Inventory reservation and order creation run in one PostgreSQL transaction
with row locking. If requested stock is unavailable, the transaction rolls
back and returns the current available quantity. Money is recalculated on the
server; submitted totals are never trusted.

## Identity and authorization

A signed demo-session cookie selects one seeded user. Shopper and admin routes
have distinct route groups. `proxy.ts` may redirect obvious anonymous
requests, but it does not infer roles from the cookie. Protected loaders and
every action perform the authoritative role check against the database.
Session payloads contain only an opaque user id and expiry.

## Cache consistency contract

- Cart and order reads are uncached, user-specific runtime data.
- Product publication and price updates call `updateTag` because Studio users
  require read-your-own-writes.
- Inventory display uses a short product-specific cache tag; cart changes do
  not invalidate public catalog content unless availability crosses a visible
  state boundary.
- External-style inventory updates use `revalidateTag(..., 'max')` through the
  webhook route because stale-while-revalidate is acceptable there.
- Path invalidation is reserved for route-wide output without a stable data tag.

## Next.js concepts proven

- Server Actions, `useActionState`, `useFormStatus`, and `useOptimistic`.
- Progressive-enhancement forms and redirect behavior.
- Server-side validation, authorization, and idempotency.
- `updateTag`, `revalidateTag`, and precise cache ownership.
- Runtime cookies, protected route groups, and `proxy.ts` limitations.
- Transactional concurrency and recoverable mutation errors.

## Evidence in `/labs`

`/labs/mutations` displays the last mutation receipt for the current session:
action name, idempotency key fingerprint, transaction outcome, affected rows,
invalidated tags, and request id. `/labs/caching` compares the catalog's cached
product timestamp with the uncached database timestamp and lets an admin run
real updates through the same Studio actions. Secrets and raw session values
are never displayed.

## Failure behavior

Expected validation, authorization, conflict, and stock failures are returned
as typed action results. Unexpected failures are logged with a request id and
thrown to the nearest error boundary. Repeated idempotent checkout submissions
must never create multiple orders. A stale browser cart reconciles against the
database after every action response.

## Acceptance criteria

- Core cart operations work with and without client hydration.
- Two concurrent checkouts cannot oversell the same inventory row.
- Duplicate checkout submissions create one order.
- Shopper/admin authorization is enforced in loaders and actions, not only in
  route interception.
- Product edits produce the documented immediate or stale-while-revalidate
  behavior and the caching lab proves which path occurred.
- Mutation and cache evidence comes from real receipts and timestamps.
- Critical-path verification covers optimistic rollback, repeated checkout,
  shopper/admin authorization, and two concurrent attempts for the final stock
  item, with outcomes confirmed in the browser and database.

## Out of scope

Payment processing, shipment, refunds, password login, distributed locks, and
a remote cache handler are not implemented.
