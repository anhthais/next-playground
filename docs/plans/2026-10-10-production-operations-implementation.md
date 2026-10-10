# Production Operations Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the commerce application observable and shippable with request correlation, runtime instrumentation, secure webhooks, health/readiness, a real operations lab, and standalone Docker deployment.

**Architecture:** A request id propagated from `proxy.ts` correlates structured logs, Next instrumentation, mutations, route handlers, and lab evidence. Operations endpoints are small Route Handlers; standalone Docker runs one non-root Next server against PostgreSQL with explicit release-time migration.

**Tech Stack:** Existing Northstar stack, Next.js instrumentation files, `after()` from `next/server`, Node crypto, PostgreSQL, JSON logs, standalone output, Docker multi-stage builds, and Docker Compose.

**Spec:** `docs/specs/2026-10-10-production-operations.md`

## Global Constraints

- No unit, integration, or browser test framework; verification uses static gates, HTTP probes, browser flows, database inspection, logs, and Docker.
- Never log cookies, authorization values, preview secrets, webhook secrets, raw form bodies, addresses, or database URLs.
- Accept an incoming request id only when it matches a strict bounded pattern; otherwise generate a new UUID.
- Liveness has no downstream dependency. Readiness checks PostgreSQL with a strict timeout.
- Webhook verification uses raw request bytes before JSON parsing and rejects stale, oversized, malformed, invalid, and replayed requests distinctly.
- Fault injection and sensitive lab evidence are unavailable unless `LABS_ENABLED=1`; operations evidence additionally requires an admin viewer.
- Database migration is an explicit release command, never an application-start side effect.
- The production container runs as non-root and contains no development dependencies or source-only planning artifacts.

## Review Focus

- Malicious or oversized request-id headers must not enter logs unchanged or cause response-header injection.
- PostgreSQL downtime must fail readiness quickly while liveness remains successful.
- A valid webhook replay must not apply invalidation or event effects twice.
- A webhook body whose parsed JSON matches but raw bytes differ must fail the original signature.
- Docker startup without required environment values must fail clearly instead of entering a restart loop with ambiguous logs.

---

### Task 1: Request Correlation and Structured Logging

**Files:**

- Modify: `proxy.ts`
- Create: `lib/observability/request-id.ts`
- Create: `lib/observability/logger.ts`
- Create: `lib/observability/context.ts`
- Modify: `features/cart/actions.ts`
- Modify: `features/checkout/actions.ts`
- Modify: `features/studio/actions.ts`
- Modify: `features/labs/evidence.ts`

**Interfaces:**

- Produces: `REQUEST_ID_HEADER = 'x-request-id'`.
- Produces: `normalizeRequestId(value: string | null): string`.
- Produces: `getRequestContext(): Promise<{ requestId: string; path?: string }>`.
- Produces: `logEvent(event: LogEvent): void`, emitting one JSON object per line.
- Produces: `withObservedOperation<T>(name: string, operation: () => Promise<T>, fields?: SafeLogFields): Promise<T>`.

- [ ] **Step 1: Normalize and propagate request ids in Proxy**

  Accept only ASCII ids matching the documented length/pattern, generate UUID otherwise, set the id on forwarded request headers and response headers, and keep Proxy free of database or Node-only heavy imports.

- [ ] **Step 2: Build a redacting structured logger**

  Allow only explicit safe fields: timestamp, level, event, request id, route, method, status, duration, role, cache policy, entity type/id, outcome, and error class. Serialize errors without stack in production browser-facing output while retaining stack in server logs.

- [ ] **Step 3: Correlate existing actions and evidence**

  Read the forwarded request id inside actions and server routes, persist it in mutation receipts, and include it in existing rendering/mutation/cache evidence panels.

- [ ] **Step 4: Verify propagation and redaction**

  Send requests with absent, valid, oversized, Unicode, and newline-like request ids. Confirm response header normalization and one correlated id across server logs and mutation receipts; inspect that secrets and submitted addresses are absent.

- [ ] **Step 5: Run quality gates and commit**

  Run format, lint, type checking, and build. Commit as `feat: add correlated structured logging`.

### Task 2: Server and Client Instrumentation

**Files:**

- Modify: `lib/db/schema.ts`
- Create: `drizzle/0002_runtime_events.sql`
- Create: `lib/observability/runtime-events.ts`
- Create: `instrumentation.ts`
- Create: `instrumentation-client.ts`
- Create: `app/api/telemetry/client/route.ts`
- Create: `features/labs/runtime-evidence.ts`

**Interfaces:**

- Produces table: `runtimeEvents` with bounded kind, route, request id, duration, status, safe metadata, and timestamp.
- Produces: `recordRuntimeEvent(input: RuntimeEventInput): Promise<void>`.
- Produces: `register(): Promise<void>` and typed `onRequestError` instrumentation export.
- Produces: `onRouterTransitionStart(url: string, navigationType: 'push' | 'replace' | 'traverse', event: NavigateEvent): void`.
- Produces: `POST /api/telemetry/client` accepting a small allowlisted event envelope.

- [ ] **Step 1: Add bounded runtime event storage**

  Restrict event kinds and metadata keys, cap string lengths, set a retention timestamp, and keep insert failure non-fatal to product requests.

- [ ] **Step 2: Register server instrumentation**

  Emit process/runtime registration once and implement `onRequestError` using the documented Next instrumentation signature. Redact sensitive request information and await only the bounded event write.

- [ ] **Step 3: Add minimal client instrumentation**

  Mark navigation starts synchronously, record completion from browser lifecycle events, and send a bounded payload with `navigator.sendBeacon` or deferred `fetch`. Do not block hydration or load an analytics library.

- [ ] **Step 4: Protect telemetry ingestion**

  Enforce content type, content length, same-origin signal, schema, event allowlist, rate-friendly payload size, and no arbitrary metadata keys. Return `204` for accepted events.

- [ ] **Step 5: Verify instrumentation and commit**

  Inspect one direct render error, one handled region error, one Server Action error, and push/replace/traverse navigations. Confirm bounded database rows and correlated logs. Run quality gates and commit as `feat: instrument server and client runtime`.

### Task 3: Health, Readiness, and Deferred Work

**Files:**

- Modify: `.env.example`
- Modify: `lib/env/server.ts`
- Create: `app/api/health/route.ts`
- Create: `app/api/ready/route.ts`
- Create: `lib/observability/readiness.ts`
- Modify: selected mutation and webhook completion paths to use `after()`
- Create: `docs/operations/health-and-readiness.md`

**Interfaces:**

- Produces: `GET /api/health -> { status: 'ok'; build: string }`.
- Produces: `GET /api/ready -> { status: 'ready' } | { status: 'unready'; requestId: string }`.
- Produces: `checkDatabaseReadiness(timeoutMs: number): Promise<ReadinessResult>` with a fixed production timeout of 1500 ms.
- Produces: validated `APP_VERSION`, defaulting to the package version locally
  and supplied explicitly in release images.

- [ ] **Step 1: Implement dependency-free liveness**

  Return a small no-store response without querying PostgreSQL, reading session state, or importing product repositories.

- [ ] **Step 2: Implement bounded readiness**

  Execute a minimal database query under the timeout contract, return 200 only on success, return 503 with request id on timeout/failure, and emit a structured event.

- [ ] **Step 3: Use `after()` only for non-critical follow-up**

  Move best-effort log/event flushing that may happen after the response into `after()`. Keep database mutation, receipt write, cache invalidation required for consistency, and response selection before returning.

- [ ] **Step 4: Verify dependency behavior and commit**

  Probe both endpoints with PostgreSQL available and unavailable, confirm latency bound and status codes, and inspect that deferred events appear after successful responses. Run quality gates and commit as `feat: add runtime health boundaries`.

### Task 4: Secure Catalog Webhook

**Files:**

- Modify: `.env.example`
- Modify: `lib/env/server.ts`
- Modify: `lib/db/schema.ts`
- Create: `drizzle/0003_webhook_events.sql`
- Create: `features/webhooks/catalog-contract.ts`
- Create: `features/webhooks/signature.ts`
- Create: `features/webhooks/repository.ts`
- Create: `app/api/webhooks/catalog/route.ts`
- Create: `scripts/sign-webhook.ts`
- Create: `docs/verification/catalog-webhook.md`

**Interfaces:**

- Produces table: `webhookEvents` with unique provider event id, type, product id, received timestamp, processing status, and safe error code.
- Produces: `verifyWebhookSignature(input: { rawBody: Uint8Array; timestamp: string; signature: string; secret: string; now: Date }): SignatureResult`.
- Produces: `POST /api/webhooks/catalog` for `product.updated` and `inventory.updated` events.
- Produces: `pnpm webhook:sign --file <path> --timestamp <unix>` helper for local probes.

- [ ] **Step 1: Define the raw-body signature contract**

  Use HMAC-SHA256 over `<timestamp>.<raw-body>`, lowercase hexadecimal output, constant-time equal-length comparison, five-minute timestamp tolerance, and dedicated headers for signature, timestamp, and event id.

- [ ] **Step 2: Bound and validate requests before effects**

  Reject unsupported method/content type, content length over 64 KiB, actual body over 64 KiB, malformed headers, stale timestamp, invalid signature, malformed JSON, and unknown event schema before cache invalidation.

- [ ] **Step 3: Enforce replay protection**

  Insert the unique event id before applying effects. Return an idempotent accepted response for an exact replay without repeating invalidation; reject conflicting reuse of an event id.

- [ ] **Step 4: Apply external consistency policy**

  For valid events, call `revalidateTag(productTag(id), 'max')` and only the necessary catalog/category tags. Record outcome and use `after()` for non-critical structured logging.

- [ ] **Step 5: Execute the HTTP probe matrix**

  Send valid, invalid-signature, stale, malformed, oversized, duplicate, and conflicting-id requests using the signing helper and `curl`/PowerShell. Inspect status, event rows, logs, and cached/database timestamps; record results in `docs/verification/catalog-webhook.md`.

- [ ] **Step 6: Run quality gates and commit**

  Run format, lint, type checking, and build. Commit as `feat: add secure catalog webhook`.

### Task 5: Request Lifecycle and Runtime Labs

**Files:**

- Create: `features/labs/request-lifecycle.ts`
- Create: `features/labs/components/request-timeline.tsx`
- Create: `features/labs/components/runtime-status.tsx`
- Create: `app/labs/request-lifecycle/page.tsx`
- Create: `app/labs/runtime/page.tsx`
- Modify: `app/labs/page.tsx`
- Modify: `app/labs/layout.tsx`
- Create: `docs/labs/authoring.md`

**Interfaces:**

- Produces: `getRequestTimeline(requestId: string, viewer: Viewer): Promise<readonly RuntimeEventView[]>`.
- Produces: `getRuntimeStatus(viewer: Viewer): Promise<RuntimeStatus>`.

- [ ] **Step 1: Build the request lifecycle view**

  Show proxy receipt, server render, action/handler, database outcome, cache policy, deferred work, and response events ordered by server timestamp. Require admin for persisted operational details.

- [ ] **Step 2: Build runtime status**

  Show build id, Node runtime, labs state, database readiness, cache storage limitation, and latest safe runtime events. Do not expose environment values or process internals beyond the allowlist.

- [ ] **Step 3: Complete the lab index**

  Organize Rendering, Caching, Mutations, Routing, Request Lifecycle, and Runtime by system boundary. Each lab includes real trigger, server evidence, implementation map, expected browser/terminal observation, and reset path.

- [ ] **Step 4: Remove remaining notebook semantics**

  Search UI copy, docs, CSS, and components for `topic`, `lesson`, `notebook`, `curriculum`, and simulated timers. Remove or rewrite every occurrence not needed for migration history in the approved specs/plans.

- [ ] **Step 5: Document lab authoring and commit**

  Define the executable-lab contract, security gate, evidence rules, reset requirement, and prohibition on fake client timing in `docs/labs/authoring.md`. Run quality gates and commit as `feat: complete observable systems lab`.

### Task 6: Standalone Docker Release Path

**Files:**

- Create: `Dockerfile`
- Create: `.dockerignore`
- Modify: `compose.yaml`
- Modify: `package.json`
- Create: `scripts/release-migrate.ts`
- Create: `docs/operations/docker.md`
- Create: `docs/verification/docker-release.md`

**Interfaces:**

- Produces: `pnpm release:migrate` as an explicit, idempotent migration command.
- Produces: `northstar-app` image running `.next/standalone/server.js` as non-root.
- Produces Compose services: `db` and `app`, each with explicit health behavior.

- [ ] **Step 1: Build a deterministic multi-stage image**

  Use Corepack with the repository pnpm version, `pnpm install --frozen-lockfile`, one production build stage, standalone output, copied `public` and `.next/static`, and a non-root runtime user. Exclude `.git`, `.next`, local env files, docs/plans, and development caches from build context.

- [ ] **Step 2: Add explicit release migration**

  Run checked-in SQL migrations and exit. Do not seed and do not start the web process from the migration script.

- [ ] **Step 3: Add the application Compose service**

  Wait for database health, run migration as an explicit operator command, start the app with required environment, expose the chosen port, and use `/api/health` for container health.

- [ ] **Step 4: Verify the production image**

  Build from a clean context, inspect image user and contents, run migrations, start app/db, probe health/readiness, execute catalog → cart → checkout → order smoke flow, stop PostgreSQL to inspect readiness, and restart to confirm durable data.

- [ ] **Step 5: Record results and commit**

  Record image tag, commands, health output, smoke outcome, restart behavior, and known single-instance cache limitation in `docs/verification/docker-release.md`. Commit as `build: add standalone docker release path`.

### Task 7: Final Documentation and Repository Cleanup

**Files:**

- Replace: `README.md`
- Modify: `docs/architecture.md`
- Modify: `docs/data-and-cache-ownership.md`
- Modify: `docs/labs/authoring.md`
- Modify: `docs/operations/health-and-readiness.md`
- Modify: `docs/operations/docker.md`
- Delete: any remaining `docs/topics/**`, `docs/superpowers/**`, `.superpowers/**`, and topic-era assets/code found by the cleanup scan.
- Create: `docs/verification/final-critical-paths.md`

**Interfaces:**

- Produces one current documentation set for setup, architecture, data/cache ownership, labs, operations, and verification.

- [ ] **Step 1: Rewrite README for the shipped application**

  Cover product purpose, architecture, prerequisites, environment, database bootstrap, development, demo identities, routes, labs enablement, migration, standalone Docker, quality commands, and explicit non-goals. Do not describe the old curriculum.

- [ ] **Step 2: Run the final obsolete-artifact scan**

  Use `rg --files` and content search to remove all old topic code/docs/assets, Runtime Core files, custom palette implementation, obsolete shared primitives, empty planning artifact folders, and unused dependencies.

- [ ] **Step 3: Execute final critical paths**

  Verify responsive storefront/search/product; streamed success and failure; cart persistence and rollback; checkout idempotency and contention; order ownership; Studio cache updates; quick view; account slots; Draft Mode isolation; metadata/discovery; webhook matrix; request correlation; health/readiness; labs security; and Docker restart behavior.

- [ ] **Step 4: Record final verification**

  Write commands, environment, observed outputs, deviations, and resolved issues in `docs/verification/final-critical-paths.md`. Do not convert the checklist into an automated test suite.

- [ ] **Step 5: Run final quality gates**

  Run `pnpm format:check`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`, `pnpm why three @react-three/fiber`, and a production container build. Expected: all quality commands pass and obsolete packages are absent.

- [ ] **Step 6: Commit**

  Commit as `docs: finalize northstar commerce systems lab`.
