# Data and cache ownership

## Data boundaries

- `features/catalog/repository.ts` owns product, category, inventory, review, search, and discovery reads and returns render DTOs.
- `features/cart`, `features/checkout`, and `features/studio` own their transactions and mutation receipts.
- `features/orders` enforces order ownership at query time.
- `features/webhooks` owns external event validation and idempotency.
- `features/labs` reads bounded evidence but does not duplicate product writes.

All database modules are server-only. Route and component code must not issue ad hoc SQL.

## Cache boundaries

`features/catalog/cache.ts` is the public cached-read gateway. It applies `use cache`, explicit lifetimes, and semantic tags without reading cookies or headers. Product, category, and catalog tags are defined centrally in `lib/cache/tags.ts`.

Studio mutations complete their database transaction before calling `updateTag`, giving the current request read-your-own-writes behavior. External webhooks use `revalidateTag(..., 'max')` after durable replay registration, producing stale-while-revalidate behavior. Draft Mode bypasses the public cache entirely.

The cart page authenticates and reads its initial cart in a Server Component. That result seeds one browser TanStack Query cache under `['cart']`. Authenticated `/api/cart` handlers own subsequent reads and mutations, and successful responses replace optimistic cache data with the canonical server cart. Failed quantity and removal mutations restore their snapshots; per-product sequence numbers prevent an older response from replacing a newer edit.

Zustand owns shared interface state for the adaptive header and mobile navigation only. It does not store cart records or duplicate server state.

## Evidence and retention

Mutation receipts store hashes and safe metadata, never raw form values. Runtime events accept only enumerated kinds and metadata keys and expire after seven days. Lab scenario cookies are read only when `LABS_ENABLED=1`; persisted operations evidence additionally requires an admin viewer.

The default cache is local to each Next process. Multi-instance deployment requires a shared cache handler and coordinated invalidation, which are outside this repository.
