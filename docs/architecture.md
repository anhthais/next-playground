# Architecture

Northstar uses Server Components by default. Route files compose features; domain code owns data access and mutation policy; shared libraries own authentication, database, cache tags, environment contracts, and observability.

## Request lifecycle

`proxy.ts` validates or generates a bounded request id, forwards it to the application, and returns it to the caller. Server Actions, Route Handlers, structured logs, mutation receipts, runtime events, and operations labs reuse that correlation id. `instrumentation.ts` records process registration and framework-captured server errors. `instrumentation-client.ts` sends a small allowlisted navigation envelope without blocking hydration.

## Rendering and routing

The storefront uses Partial Prerendering and Suspense to keep stable shells available while database-backed regions stream. Search state belongs to the URL. Product identity renders before independent reviews and recommendations. Search owns an intercepted quick-view slot; account regions use independent parallel slots. Draft Mode uses uncached reads and never enters public catalog caches.

Every route owns its page-only components and matching loading geometry in a direct `_components` directory. Shared controls come from the current shadcn React Aria registry under `components/ui`; custom reusable compositions live in named folders under `components`. The site header remains a custom composition because it owns product navigation behavior. It uses Zustand for its `top`, `expanded`, and `compact` interface states and the mobile Sheet state.

The header lies flat on the page background at the top. Directional scroll accumulation turns it into an expanded acrylic surface while moving upward and a narrower compact surface while moving downward. Reduced motion, reduced transparency, and browsers without backdrop filtering receive stable fallbacks.

## Trust boundaries

Session cookies carry identity only; the DAL reads the current role from PostgreSQL. Shopper and admin mutations re-authorize on the server. Checkout executes inventory locking, order creation, cart clearing, and receipt creation transactionally. Webhooks verify exact raw bytes, timestamp freshness, payload bounds, schema, and unique provider event id before invalidating cache tags.

## Operations

Liveness has no database query. Readiness executes a bounded PostgreSQL probe. Non-critical telemetry uses `after()` and cannot change product outcomes. The standalone image starts one non-root Next process; database migration is a separate release operation. Process-local cache behavior is suitable for this single-instance lab, not an unmodified horizontal production deployment.
