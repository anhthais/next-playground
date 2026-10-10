# Production Operations — Scoped Specification

**Parent:** [Commerce Systems Lab](./2026-10-10-commerce-systems-lab-program.md)
**Depends on:** All product slices
**Outcome:** Observable request lifecycle, safe webhooks and fault injection,
standalone Docker deployment, and an operations-focused Systems Lab.

## Runtime architecture

Every request receives or propagates a validated request id. Server logs are
structured JSON with route, method, status, duration, request id, user role
when known, cache policy label, and error classification. Logs never include
cookies, tokens, full form payloads, or database credentials.

`instrumentation.ts` registers server instrumentation once per process.
`instrumentation-client.ts` records navigation timing and recoverable client
errors without blocking hydration. Non-critical audit/log flushing uses
`after()` where loss on abrupt process termination is acceptable.

## Route handlers

- `GET /api/health` reports liveness without a database dependency.
- `GET /api/ready` checks database readiness with a strict timeout.
- `POST /api/webhooks/catalog` validates signature, body size, schema,
  timestamp tolerance, and idempotency before recording the event and
  revalidating product tags.
- Lab-only fault controls are unavailable unless `LABS_ENABLED=1`; scenario
  names, latency, and failure modes are bounded by a server allowlist.

## Systems Lab contract

The final `/labs` index organizes scenarios by observed system boundary rather
than curriculum order:

- **Request lifecycle:** request id, proxy decision, server render, action or
  handler, deferred work, and response timing.
- **Rendering:** static shell, streamed regions, and isolated failures.
- **Caching:** cache policy, tagged entity, mutation, invalidation, and visible
  freshness timestamps.
- **Mutations:** validation, authorization, transaction, idempotency, optimistic
  reconciliation, and audit outcome.
- **Routing:** hard/soft navigation, slots, interception, preview, and metadata.
- **Runtime:** health/readiness, structured logs, build output, environment,
  and graceful failure expectations.

Each scenario contains a goal, a link or control that performs the real flow,
a server-produced evidence panel, an implementation file map, expected browser
and terminal observations, and a reset path. It must not duplicate a lesson
article or use a client-side animation as proof.

## Docker and release lifecycle

Next.js uses `output: 'standalone'`. A multi-stage Dockerfile installs locked
dependencies, builds once, copies the standalone server plus static/public
assets, runs as a non-root user, and exposes a health check. Docker Compose
provides the app and PostgreSQL with named volumes and explicit readiness
ordering.

Database migration is an explicit release command, not an implicit application
startup side effect. Seed is development-only and refuses production mode.
Required environment variables are parsed once by a server-only module with
clear startup failures.

## Next.js concepts proven

- `instrumentation.ts`, `instrumentation-client.ts`, navigation hooks, and
  structured server observability.
- `proxy.ts`, Route Handlers, `after()`, response headers, and runtime errors.
- Standalone output, self-hosting cache limitations, health/readiness, and
  container lifecycle.
- Webhook security, idempotency, and cache invalidation from outside a Server
  Action.

## Failure behavior

Readiness fails quickly when PostgreSQL is unavailable while liveness remains
responsive. Invalid webhook signatures, stale timestamps, oversized bodies,
and duplicate event ids produce distinct bounded responses. Expected lab
faults are tagged separately from application errors. Unhandled errors expose
only a request id to the browser and retain full context server-side.

## Documentation replacement

Rewrite `README.md` around product flows, architecture, local setup, labs, and
quality gates. Create current documentation for architecture, data/cache
ownership, lab authoring, and deployment. Remove all remaining topic-era docs
and do not restore `docs/superpowers` or `.superpowers` artifact folders.

## Acceptance criteria

- A request can be followed by one id across proxy, render, action/handler,
  database outcome, deferred work, and browser evidence.
- Health and readiness have the documented dependency behavior and timeouts.
- Signed, invalid, stale, oversized, and replayed webhook requests are exercised
  with documented HTTP commands; resulting event rows and cache freshness are
  inspected directly.
- Lab faults are unreachable when disabled and bounded when enabled.
- The final lab index exercises real product paths and contains no legacy
  notebook or topic abstraction.
- The production image runs as non-root, passes health checks, and completes a
  clean catalog-to-checkout smoke verification against PostgreSQL.
- README and current docs describe only the rebuilt application.

## Out of scope

A hosted telemetry vendor, Kubernetes manifests, distributed tracing backend,
Redis cache handler, autoscaling policy, and production secret manager are not
part of this repository iteration.
