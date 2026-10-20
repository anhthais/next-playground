# Northstar Commerce Systems Lab

Northstar is a production-shaped Next.js 16 commerce application for studying framework behavior through real product flows. The desk-tools storefront is intentionally small; the implementation surface is not. It covers Server Components, Cache Components, streaming, URL search, intercepted and parallel routes, Server Actions, transactional checkout, authorization, metadata, instrumentation, signed webhooks, and standalone Docker operations.

## Architecture

- `app/(storefront)` composes public catalog, search, product, cart, and checkout routes.
- `app/(account)` proves authenticated layouts, parallel slots, and owned-order access.
- `app/(studio)` is the admin mutation surface.
- `features/*` owns domain repositories, actions, contracts, query clients, and shared domain UI.
- `lib/db` owns Drizzle schema, client, migrations, and development seed.
- `lib/observability` owns request correlation, structured logs, readiness, and bounded runtime events.
- `app/labs` exposes executable evidence from the production paths instead of duplicate demos.
- `components/ui` contains direct shadcn React Aria primitives; reusable product compositions live in named component folders and route-specific UI lives beside its page in `_components`.

Start with the [documentation index](docs/README.md), then see
[architecture](docs/architecture.md),
[data and cache ownership](docs/data-and-cache-ownership.md), and the
[service guides](docs/services/README.md).

## Prerequisites

- Node.js 22+
- pnpm 12.3.4 through Corepack
- Docker with Compose

## Local development

```sh
corepack enable
pnpm install --frozen-lockfile
cp .env.example .env.local
docker compose up -d --wait db
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Use the landing-page identity controls to switch between the seeded shopper and admin. The shopper owns cart, checkout, and order flows; the admin owns Studio and persisted operations evidence.

Set `LABS_ENABLED=1` to enable allowlisted failure scenarios and operations evidence. Keep it disabled outside controlled environments.

## Main routes

| Route                              | Purpose                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `/`, `/search`, `/products/[slug]` | Public catalog, URL-owned search, streamed product detail               |
| `/cart`, `/checkout`, `/orders`    | Persistent cart, transactional checkout, owned orders                   |
| `/account`                         | Authenticated shell with independent activity and order slots           |
| `/studio`                          | Admin product and inventory mutation surface                            |
| `/labs`                            | Rendering, caching, mutations, routing, lifecycle, and runtime evidence |
| `/api/health`, `/api/ready`        | Liveness and PostgreSQL readiness                                       |
| `/api/webhooks/catalog`            | Raw-body signed catalog invalidation webhook                            |

## Database lifecycle

`pnpm db:migrate` applies checked-in SQL migrations. `pnpm db:seed` is development-only. Releases use the idempotent `pnpm release:migrate` command explicitly; the web process never migrates or seeds on startup.

## Standalone Docker

```sh
docker compose up -d --wait db
docker compose --profile tools run --rm migrate
docker compose up -d --build --wait app
```

The application image runs `.next/standalone/server.js` as UID 1001. Product paths are enumerated during build, so CI must provide a reachable, read-only `BUILD_DATABASE_URL`. See [Docker operations](docs/operations/docker.md) and [health/readiness](docs/operations/health-and-readiness.md).

## Quality commands

```sh
pnpm format
pnpm format:check
pnpm lint
pnpm exec tsc --noEmit
pnpm exec tsx --test tests/*.test.ts
pnpm build
```

Focused contract and source-boundary tests use the Node test runner through `tsx`. Verification also uses static gates plus HTTP, database, log, browser, and container probes recorded under `docs/verification`.

## Contribution conventions

Keep Server Components as the default and introduce client boundaries only for interaction. Keep JSX and control flow readable across multiple lines, let ESLint sort imports, and add comments only for critical invariants such as authorization, locking, idempotency, cache invalidation, signature verification, or data redaction. New code must use semantic theme tokens and must not log secrets, cookies, addresses, raw payloads, or database URLs.

## Non-goals

Northstar does not include payments, tax/shipping integrations, a hosted telemetry vendor, Redis, a distributed cache handler, Kubernetes, autoscaling, or a production secret manager. The default Next cache remains process-local and is documented as a single-instance limitation.
