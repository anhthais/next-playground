# Commerce Systems Lab — Program Specification

**Status:** Approved
**Date:** 2026-10-10
**Product name:** Northstar Commerce
**Repository:** `next-playground`

## Intent

Rebuild the repository from a collection of explanatory Next.js topic pages
into one coherent commerce application whose behavior demonstrates modern
Next.js under realistic constraints. The primary audience is an experienced
frontend engineer learning how App Router features interact across product
code, data, runtime boundaries, deployment, and failure recovery.

Success means a learner can perform a real product task, inspect the Next.js
mechanism that powered it, trigger a controlled failure, and verify the result
in the browser, server logs, database, or response metadata. A page that only
explains a concept does not count as coverage.

## Selected approach

Build two connected surfaces over the same domain and runtime:

1. **Northstar Storefront and Studio** provide the real application: catalog,
   product detail, search, cart, checkout, orders, inventory, and previews.
2. **Systems Lab** at `/labs` exposes evidence from those flows: streaming
   boundaries, cache state, request identity, mutation outcomes, routing
   behavior, failures, and runtime telemetry.

The lab is not a second implementation and does not simulate the store with
client state. It calls the same repositories, actions, route handlers, cache
tags, and instrumentation as the product surface.

### Alternatives rejected

- **Keep independent topic pages:** easy to extend, but repeats prose and fake
  controls without demonstrating system interactions.
- **Build isolated micro-demos:** each concept would be real, but the repo
  would still lack lifecycle coherence and cross-feature trade-offs.
- **Use a generic SaaS dashboard:** suitable for auth and CRUD, but weaker for
  image delivery, dynamic metadata, discovery, inventory concurrency, and
  cache invalidation than commerce.

## Program rules

Every retained learning scenario must satisfy all of these rules:

1. Use a real Next.js primitive in product code.
2. Produce observable runtime evidence rather than decorative animation.
3. Offer a safe way to exercise a failure or edge case where appropriate.
4. Store important state in the URL, server cache, signed session, or database;
   local `useState` may only represent transient interface state.
5. Keep Server Components as the default and isolate Client Components around
   browser events or optimistic interaction.
6. Avoid request waterfalls by starting independent work together and placing
   Suspense boundaries around the slowest meaningful regions.
7. Authenticate and authorize every mutation at its server entry point.
8. Make behavior verifiable in development and in the standalone Docker image.
9. Prefer concise implementation maps and evidence panels over duplicated code
   snippets.
10. Do not retain an old abstraction merely to preserve the previous lesson
    architecture.

## Product topology

```text
app/
├── (storefront)/
│   ├── page.tsx
│   ├── search/
│   ├── products/[slug]/
│   ├── cart/
│   └── checkout/
├── (account)/
│   ├── account/
│   └── orders/
├── (studio)/
│   └── studio/
├── labs/
│   ├── request-lifecycle/
│   ├── rendering/
│   ├── caching/
│   ├── mutations/
│   ├── routing/
│   └── runtime/
├── api/
│   ├── health/route.ts
│   └── webhooks/catalog/route.ts
├── sitemap.ts
└── robots.ts

features/
├── catalog/
├── cart/
├── checkout/
├── inventory/
├── orders/
├── studio/
└── labs/

lib/
├── auth/
├── cache/
├── db/
├── observability/
└── validation/
```

Route groups own layouts and navigation concerns. Feature folders own domain
queries, mutations, validation, and reusable product UI. Cross-cutting `lib`
modules contain infrastructure only; they must not become a dumping ground for
feature behavior.

## Delivery slices

The program is decomposed into four independently reviewable specifications:

1. [Foundation and Catalog](./2026-10-10-foundation-catalog.md)
2. [Commerce Runtime](./2026-10-10-commerce-runtime.md)
3. [Routing and Delivery](./2026-10-10-routing-delivery.md)
4. [Production Operations](./2026-10-10-production-operations.md)

Each slice must leave the application runnable. Implementation plans will be
executed in dependency order:

1. [Foundation and Catalog implementation](../plans/2026-10-10-foundation-catalog-implementation.md)
2. [Commerce Runtime implementation](../plans/2026-10-10-commerce-runtime-implementation.md)
3. [Routing and Delivery implementation](../plans/2026-10-10-routing-delivery-implementation.md)
4. [Production Operations implementation](../plans/2026-10-10-production-operations-implementation.md)

## Shared technical baseline

- Next.js 16.3.4 App Router and React 19.2.8.
- TypeScript strict mode and the existing `@/*` path alias.
- PostgreSQL in Docker Compose as the durable source of truth.
- Drizzle ORM with checked-in SQL migrations and deterministic seed data.
- Cache Components enabled through `cacheComponents: true`.
- `use cache`, `cacheLife`, `cacheTag`, `updateTag`, and `revalidateTag` used
  according to data ownership and consistency requirements.
- Tailwind CSS 4 with a smaller semantic design-token layer.
- No Redis, payment provider, CMS, object storage, or external identity
  provider in the initial program.
- Standalone Next.js output in a multi-stage Docker image.

## Data ownership

Core entities are `Category`, `Product`, `ProductImage`, `InventoryItem`,
`Cart`, `CartItem`, `Order`, `OrderItem`, `Review`, `User`, and
`WebhookEvent`. Money is stored as integer minor units plus ISO currency. Stock
changes and order creation occur in one database transaction. Product slugs and
webhook idempotency keys are unique.

Seed data includes two categories, at least eight products with local images,
one shopper, one administrator, reviews with different latency profiles, and
inventory cases for in-stock, low-stock, and sold-out behavior.

## Identity and safety boundary

The project uses signed, HTTP-only demo sessions for seeded users. It does not
implement password or OAuth flows. `proxy.ts` may perform optimistic route
gating, but every Server Action and protected query performs authoritative
authorization. Labs that inject latency or failures require `LABS_ENABLED=1`
and accept only an allowlist of bounded scenarios.

## Visual direction

The storefront replaces the editorial topic index as `/`. Product content and
commerce state become the visual focus. Remove the React Three Fiber scene,
custom accent palette editor, oversized learning labels, and notebook chrome.
Retain a restrained semantic token system, responsive typography, accessible
focus states, and System/Light/Dark appearance as one small client island.

The lab surface may look more technical than the storefront, but both share
navigation, typography, spacing, form controls, status semantics, and error
patterns.

## Replacement and deletion policy

This is a replacement, not a compatibility migration.

Delete during implementation:

- `app/topics/**`
- `app/_components/runtime-core/**`
- `app/_components/landing-hero.tsx`
- `app/_components/topic-index-item.tsx`
- `app/_lib/topic-registry.ts`
- `app/_lib/topic-types.ts`
- `app/api/playground/**`
- topic-only shared primitives such as `InteractiveNotebook`, `LessonSection`,
  `PrincipleStrip`, `ProductionPattern`, `ShipChecklist`, and `TopicHero`
- `docs/topics/**` and the old `docs/design-system.md`
- old topic assets under `public/images/topics/**`
- `three`, `@react-three/fiber`, and their type packages
- the seven-palette/custom-accent theme implementation

Do not add redirects for `/topics/*`; unknown old URLs use the new global
not-found experience. Rewrite `README.md` and add architecture, data, labs,
and operations documentation only after the corresponding code exists.

Old `.superpowers/**` and `docs/superpowers/**` planning artifacts are removed
when this suite is created. New design documents live only in `docs/specs` and
implementation plans live only in `docs/plans`.

## Program acceptance criteria

- A user can browse, search, inspect a product, add it to a durable cart,
  checkout, and view the created order.
- An administrator can edit product and inventory data and see intentional,
  tag-based freshness behavior on the storefront.
- Streaming, caching, mutations, advanced routing, metadata, route handlers,
  auth boundaries, instrumentation, and deployment are exercised by real app
  flows.
- `/labs` presents live evidence from those flows and contains no fake browser
  simulation of server behavior.
- Product routes remain useful with JavaScript disabled; client islands enhance
  rather than define core navigation and forms.
- `pnpm format:check`, `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`
  pass against a clean seeded database.
- No unit, integration, or browser test framework is added. Each delivery slice
  records a short critical-path smoke checklist using the browser, HTTP requests,
  database inspection, and Docker where relevant.
- The standalone Docker image starts, reports healthy, runs migrations through
  an explicit release command, and completes the storefront smoke flow.

## Non-goals

- Real payment processing, tax, shipping, refunds, or email delivery.
- Multi-tenant commerce, localization, arbitrary currencies, or marketplace
  sellers.
- A generic component library or a second documentation website.
- Perfect emulation of a distributed cache; the lab explains the per-instance
  constraint and defers remote cache infrastructure until needed.
- Preserving the old topic routes, prose, visualizations, or visual identity.
