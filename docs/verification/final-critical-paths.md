# Final critical-path verification

Environment: Windows host, Node 24 developer runtime, Next.js 16.3.4, PostgreSQL 17 Alpine, Docker Desktop, and the standalone Node 22 Alpine release image. The UI migration verification was refreshed 2026-10-18.

## Static and build gates

- `pnpm format:check`, `pnpm lint`, and `pnpm exec tsc --noEmit` pass.
- `pnpm build` emits the storefront, account, Studio, six lab routes, health/readiness, telemetry, and webhook handlers.
- `pnpm exec tsx --test tests/*.test.ts` covers cart contracts, optimistic cache sequencing, authenticated route boundaries, direct shadcn ownership, adaptive header thresholds, search pagination, and route-shaped skeletons.
- `pnpm why three @react-three/fiber` finds neither obsolete 3D dependency.
- The standalone Docker target builds from a clean ignored context.

## Product and routing paths

- Storefront, search, seeded product detail, robots, sitemap, health, and readiness return successful responses.
- Unknown product and removed legacy paths resolve through the global not-found boundary.
- Protected account, order, and Studio paths require a selected server-validated identity.
- Earlier focused records cover streamed region failure isolation, intercepted quick view, parallel account slots, Draft Mode isolation, checkout contention/idempotency, order ownership, and Studio cache freshness.
- Cart rendering is server seeded, then TanStack Query owns client refresh and optimistic mutations through authenticated route handlers. Desktop and narrow layouts keep totals and actions readable.
- The adaptive header is flat at the top, acrylic after scrolling, compact while moving down, expanded while moving up, and uses a side Sheet on mobile.

## Operations paths

- Absent, valid, oversized, and non-ASCII request ids are normalized; response headers contain the accepted/generated correlation id.
- Client telemetry accepts only same-origin, strict allowlisted envelopes.
- Liveness remains 200 while PostgreSQL is stopped; readiness returns 503 with a request id within the bounded probe window.
- Catalog webhook probes cover valid, invalid-signature, stale, malformed, oversized, replay, and conflicting-id requests. Only the valid event creates one processed row.
- Runtime and request-lifecycle evidence is available only with labs enabled and an admin viewer.

## Container paths

- Explicit release migration is idempotent and does not seed.
- The release image runs as UID 1001 and contains the standalone server/static assets without planning documents.
- Storefront, health, and readiness pass in the container.
- Restarting the app preserves PostgreSQL state.
- Stopping PostgreSQL leaves liveness healthy and makes readiness unavailable; both services recover after restart.

Detailed records: [foundation](foundation-catalog.md), [commerce runtime](commerce-runtime.md), [routing](routing-delivery.md), [webhook](catalog-webhook.md), and [Docker](docker-release.md).
