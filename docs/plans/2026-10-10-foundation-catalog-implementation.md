# Foundation and Catalog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the topic playground with a PostgreSQL-backed Northstar storefront that proves catalog, search, product rendering, streaming, caching, and failure boundaries through real application flows.

**Architecture:** Route groups compose a server-first storefront while `features/catalog` owns product contracts, queries, cache policy, and UI. PostgreSQL is the source of truth; cached public reads and uncached streamed regions expose real evidence to `/labs/rendering`.

**Tech Stack:** Next.js 16.3.4, React 19.2.8, TypeScript, Tailwind CSS 4, PostgreSQL 17, Drizzle ORM, postgres.js, Zod, Docker Compose, pnpm.

**Spec:** `docs/specs/2026-10-10-foundation-catalog.md`

## Global Constraints

- Use Next.js 16.3.4 App Router APIs documented under `node_modules/next/dist/docs`.
- Enable `cacheComponents: true`; do not add removed PPR or route-segment cache flags.
- Server Components are the default. Client Components are limited to appearance selection and interaction requiring browser APIs.
- No unit, integration, or browser test framework is added. Verification is static checks plus the critical-path smoke checklist.
- Remove the old topic architecture rather than wrapping or redirecting it.
- No external image host, Redis, CMS, identity provider, or WebGL dependency.
- Keep all currency amounts as integer minor units with ISO currency code `USD`.
- Keep runtime secrets server-only and validate environment variables before opening a database connection.

## Review Focus

- Missing or malformed environment variables must fail with one actionable startup message before the first query.
- Empty, malformed, or repeated search parameters must normalize without throwing or producing unstable canonical URLs.
- An unknown or unpublished product slug must render product not-found, never an empty success page.
- A failed streamed recommendation or review region must not remove the product shell or the other region.
- Disabled labs must ignore fault-injection cookies and execute normal production behavior.

---

### Task 1: Database and Runtime Foundation

**Files:**

- Modify: `package.json`
- Modify: `pnpm-lock.yaml`
- Modify: `next.config.ts`
- Modify: `.gitignore`
- Create: `.env.example`
- Create: `compose.yaml`
- Create: `drizzle.config.ts`
- Create: `lib/env/server.ts`
- Create: `lib/db/client.ts`
- Create: `lib/db/schema.ts`
- Create: `lib/db/migrate.ts`
- Create: `lib/db/seed.ts`
- Create: `drizzle/0000_catalog.sql`
- Create: `public/products/aurora-desk-lamp.webp`
- Create: `public/products/axis-keyboard.webp`
- Create: `public/products/orbit-monitor-arm.webp`
- Create: `public/products/relay-desk-shelf.webp`
- Create: `public/products/signal-task-light.webp`
- Create: `public/products/vector-desk-mat.webp`
- Create: `public/products/frame-laptop-stand.webp`
- Create: `public/products/field-cable-kit.webp`

**Interfaces:**

- Produces: `serverEnv: { DATABASE_URL: string; LABS_ENABLED: boolean }`
- Produces: `db`, a server-only Drizzle PostgreSQL client.
- Produces tables: `users`, `categories`, `products`, `productImages`, `inventoryItems`, and `reviews`.
- Produces scripts: `db:generate`, `db:migrate`, `db:seed`, and `db:reset`.

- [ ] **Step 1: Replace infrastructure dependencies**

  Remove `three`, `@react-three/fiber`, and `@types/three`. Add `drizzle-orm`, `postgres`, and `zod`; add `drizzle-kit` and `tsx` as development dependencies. Keep exact versions recorded by the lockfile.

- [ ] **Step 2: Configure Next.js and local PostgreSQL**

  Set `cacheComponents: true` and `output: 'standalone'` in `next.config.ts`. Add a `postgres:17-alpine` service with a named volume and health check in `compose.yaml`. Document only required local values in `.env.example`.

- [ ] **Step 3: Define and validate server environment**

  Export `serverEnv` from `lib/env/server.ts` using a Zod schema. Interpret only the exact string `"1"` as enabled for `LABS_ENABLED`; never expose this module to Client Components.

- [ ] **Step 4: Define the catalog schema**

  Use UUID primary keys, unique category/product slugs, integer price amounts, `USD` currency, product status (`draft | published | archived`), explicit image dimensions and order, non-negative inventory constraints, and review rating constrained to `1..5`.

- [ ] **Step 5: Create deterministic migration and seed commands**

  Seed two users (`shopper`, `admin`), two categories, at least eight products, ordered local images, reviews, and in-stock/low-stock/sold-out inventory. Make repeated development seeding deterministic by stable slugs and upsert behavior.

- [ ] **Step 6: Add local product media**

  Store responsive source images under `public/products`; include width, height, and meaningful alt text in seed data. Do not retain `public/images/topics`.

- [ ] **Step 7: Verify the foundation**

  Run `pnpm install`, `docker compose up -d db`, `pnpm db:migrate`, and `pnpm db:seed`. Inspect row counts with the database CLI and run `pnpm exec tsc --noEmit`.

- [ ] **Step 8: Commit**

  Commit as `chore: establish catalog database foundation`.

### Task 2: Storefront Shell and Topic-Era Removal

**Files:**

- Delete: `app/topics/**`
- Delete: `app/_components/**`
- Delete: `app/_lib/**`
- Delete: `app/api/playground/**`
- Delete: `components/ui/interactive-notebook.tsx`
- Delete: `components/ui/lesson-section.tsx`
- Delete: `components/ui/principle-strip.tsx`
- Delete: `components/ui/production-pattern.tsx`
- Delete: `components/ui/ship-checklist.tsx`
- Delete: `components/ui/topic-hero.tsx`
- Delete: `components/ui/status-badge.tsx`
- Delete: `components/ui/code-example.tsx`
- Delete: `components/ui/code-block.tsx`
- Delete: `components/ui/copy-code-button.tsx`
- Delete: `components/ui/section-label.tsx`
- Delete: `docs/topics/**`
- Delete: `docs/design-system.md`
- Delete: `public/images/topics/**`
- Replace: `app/layout.tsx`
- Replace: `app/globals.css`
- Replace: `app/not-found.tsx`
- Replace: `components/ui/site-header.tsx`
- Replace: `components/ui/site-footer.tsx`
- Replace: `components/ui/page-shell.tsx`
- Create: `components/ui/appearance-switcher.tsx`
- Create: `components/ui/button.tsx`
- Create: `components/ui/field.tsx`
- Create: `components/ui/price.tsx`
- Create: `components/ui/status-message.tsx`
- Replace: `components/theme/theme-contract.ts`
- Replace: `components/theme/theme-bootstrap.ts`
- Replace: `components/theme/theme-provider.tsx`
- Delete: `components/theme/theme-switcher.tsx`

**Interfaces:**

- Produces: `PageShell`, `SiteHeader`, `SiteFooter`, `Button`, `Field`, `Price`, and `StatusMessage`.
- Produces: `Appearance = 'system' | 'light' | 'dark'` with local persistence only.

- [ ] **Step 1: Remove the old learning architecture and obsolete assets**

  Delete every listed topic, notebook, Runtime Core, topic registry, topic API, topic document, and topic asset. Confirm no import references `/topics`, `InteractiveNotebook`, `RuntimeCore`, or topic registry symbols.

- [ ] **Step 2: Replace the theme system**

  Keep only System/Light/Dark appearance, a fixed Northstar accent, validated local storage, pre-hydration application, OS change tracking in System mode, and semantic light/dark tokens. Remove palette names, custom color input, MutationObserver scene integration, and palette CSS branches.

- [ ] **Step 3: Build the shared commerce shell**

  Header navigation exposes Shop, Search, Cart, Account, Studio, and Labs. Render user-specific controls later through a nested Suspense-ready slot rather than awaiting session data in the root layout.

- [ ] **Step 4: Replace global styles**

  Keep reset, semantic tokens, typography, focus, form controls, product-grid primitives, skeletons, dialog primitives, and reduced-motion behavior. Remove notebook, topic, code-block, constellation, and curriculum selectors.

- [ ] **Step 5: Verify the replacement boundary**

  Run `rg -n "topics/|InteractiveNotebook|RuntimeCore|three|data-palette" app components docs package.json`. Expected: no product-code matches. Run `pnpm format`, `pnpm lint`, and `pnpm exec tsc --noEmit`.

- [ ] **Step 6: Commit**

  Commit as `refactor: replace topic shell with commerce shell`.

### Task 3: Catalog Domain and Cached Read Contracts

**Files:**

- Create: `features/catalog/types.ts`
- Create: `features/catalog/search-params.ts`
- Create: `features/catalog/repository.ts`
- Create: `features/catalog/cache.ts`
- Create: `features/catalog/components/product-card.tsx`
- Create: `features/catalog/components/product-grid.tsx`
- Create: `features/catalog/components/product-media.tsx`
- Create: `features/catalog/components/stock-status.tsx`
- Create: `lib/cache/tags.ts`

**Interfaces:**

- Produces: `type CatalogSearch = { q: string; category: string | null; sort: 'featured' | 'price-asc' | 'price-desc' | 'newest'; cursor: string | null }`.
- Produces: `parseCatalogSearch(input: Record<string, string | string[] | undefined>): CatalogSearch`.
- Produces: `serializeCatalogSearch(input: CatalogSearch): URLSearchParams`.
- Produces: `listFeaturedProducts(): Promise<readonly ProductCardModel[]>`.
- Produces: `searchProducts(input: CatalogSearch): Promise<CatalogPage>`.
- Produces: `getPublishedProductBySlug(slug: string): Promise<ProductDetail | null>`.
- Produces: `listPublishedProductSlugs(): Promise<readonly string[]>`.
- Produces: `getProductReviews(productId: string): Promise<readonly ReviewModel[]>`.
- Produces: `getRecommendations(productId: string, categoryId: string): Promise<readonly ProductCardModel[]>`.
- Produces: `catalogTag`, `categoryTag(slug)`, and `productTag(id)`.

- [ ] **Step 1: Define minimal catalog DTOs**

  Return only fields rendered by storefront components. Keep Drizzle row types inside the repository; never pass raw database records into Client Components.

- [ ] **Step 2: Implement canonical search parsing**

  Collapse array values to the first item, trim and cap `q`, validate sort against the four-value allowlist, validate cursor shape, and omit default values during serialization.

- [ ] **Step 3: Implement repository reads without waterfalls**

  Execute independent count/item or review/recommendation reads in parallel. Use stable cursor ordering with a unique tie-breaker. Return `null` for unavailable public products.

- [ ] **Step 4: Apply Cache Components policy**

  Put `'use cache'`, `cacheLife`, and `cacheTag` inside public catalog read boundaries. Do not read cookies, headers, or lab scenario state inside shared cached functions.

- [ ] **Step 5: Build server-first catalog presentation**

  Use `next/image` with explicit sizes, stable geometry, one prioritized primary image, and lazy secondary media. Keep product cards free of client JavaScript.

- [ ] **Step 6: Verify contracts**

  Run type checking and execute one temporary `tsx` smoke command that imports search parsing and prints normalized output for empty, malformed, and repeated parameters. Remove the temporary command after inspection.

- [ ] **Step 7: Commit**

  Commit as `feat: add cached catalog domain`.

### Task 4: Home and URL-Owned Search

**Files:**

- Delete: `app/page.tsx`
- Create: `app/(storefront)/layout.tsx`
- Create: `app/(storefront)/page.tsx`
- Create: `app/(storefront)/search/page.tsx`
- Create: `app/(storefront)/search/loading.tsx`
- Create: `app/(storefront)/search/error.tsx`
- Create: `features/catalog/components/catalog-home.tsx`
- Create: `features/catalog/components/search-form.tsx`
- Create: `features/catalog/components/search-controls.tsx`
- Create: `features/catalog/components/search-results.tsx`
- Create: `features/catalog/components/cursor-link.tsx`

**Interfaces:**

- Consumes: catalog DTOs, parser, serializer, and repository reads from Task 3.
- Produces: `/` and `/search?q=&category=&sort=&cursor=`.

- [ ] **Step 1: Compose the storefront landing page**

  Replace the marketing hero with featured products, category entry points, and a compact product statement. Keep the page a Server Component.

- [ ] **Step 2: Build progressive URL search**

  Use a native GET form as the baseline. Read the asynchronous `searchParams` promise inside a Suspense-owned results component, normalize once, and build all pagination links through `serializeCatalogSearch`.

- [ ] **Step 3: Add empty, loading, and error behavior**

  Preserve the search form outside the results fallback. Distinguish no-query discovery, zero matches, invalid cursor normalization, and repository failure.

- [ ] **Step 4: Verify critical search paths**

  In the browser verify `/`, an empty `/search`, a multi-filter URL, malformed sort/cursor values, zero results, pagination, back/forward navigation, JavaScript-disabled GET submission, and mobile overflow.

- [ ] **Step 5: Run quality gates and commit**

  Run `pnpm format`, `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`. Commit as `feat: add catalog landing and url search`.

### Task 5: Product Route, Streaming, and Metadata

**Files:**

- Create: `app/(storefront)/products/[slug]/page.tsx`
- Create: `app/(storefront)/products/[slug]/loading.tsx`
- Create: `app/(storefront)/products/[slug]/error.tsx`
- Create: `app/(storefront)/products/[slug]/not-found.tsx`
- Create: `app/(storefront)/products/[slug]/opengraph-image.tsx`
- Create: `features/catalog/components/product-detail.tsx`
- Create: `features/catalog/components/product-reviews.tsx`
- Create: `features/catalog/components/product-recommendations.tsx`
- Create: `features/catalog/components/region-error.tsx`
- Create: `features/labs/scenario.ts`

**Interfaces:**

- Consumes: `getPublishedProductBySlug`, `getProductReviews`, `getRecommendations`, and `listPublishedProductSlugs`.
- Produces: `readLabScenario(): Promise<LabScenario | null>` where scenarios are disabled unless `LABS_ENABLED=1`.
- Produces: `applyLabScenario(boundary: 'reviews' | 'recommendations', scenario: LabScenario | null): Promise<void>` with bounded delay/failure allowlists.

- [ ] **Step 1: Build the product shell**

  Await `params` only in the product subtree, call `notFound()` for absent products, and render identity, media, price, and stock before secondary regions.

- [ ] **Step 2: Stream independent secondary regions**

  Start reviews and recommendations independently and wrap each in its own Suspense and error-isolation boundary. A failure in either region must preserve the product shell and sibling region.

- [ ] **Step 3: Add route conventions**

  Implement route loading, route error reset, segment not-found, and `generateStaticParams` for seeded published products. Do not use deprecated route-segment cache exports.

- [ ] **Step 4: Add dynamic metadata and OG image**

  Share request-local product reads with React `cache` where metadata and page need the same DTO. Emit canonical URL, title, description, product image metadata, and a generated Open Graph image.

- [ ] **Step 5: Verify product behavior**

  Inspect a seeded product with throttling, delayed reviews, delayed recommendations, isolated review failure, isolated recommendation failure, unknown slug, sold-out product, metadata, and generated OG response.

- [ ] **Step 6: Run quality gates and commit**

  Run format, lint, type checking, and production build. Commit as `feat: add streamed product experience`.

### Task 6: Real Rendering Lab and Foundation Documentation

**Files:**

- Create: `features/labs/evidence.ts`
- Create: `features/labs/components/evidence-panel.tsx`
- Create: `features/labs/components/implementation-map.tsx`
- Create: `app/labs/layout.tsx`
- Create: `app/labs/page.tsx`
- Create: `app/labs/rendering/page.tsx`
- Create: `app/labs/rendering/actions.ts`
- Replace: `README.md`
- Create: `docs/architecture.md`
- Create: `docs/data-and-cache-ownership.md`
- Create: `docs/verification/foundation-catalog.md`

**Interfaces:**

- Produces: `type RenderEvidence = { requestId: string; shellAt: string; reviewsAt?: string; recommendationsAt?: string; status: string; scenario: string | null }`.
- Produces: signed lab scenario setters/clearers that mutate only an allowlisted cookie when labs are enabled.

- [ ] **Step 1: Add server-produced evidence**

  Generate a request id for lab flows, record timestamps at actual server boundaries, and render evidence as text/table output. Do not derive server timing from client animation clocks.

- [ ] **Step 2: Build the rendering lab**

  Link directly to the chosen product and provide forms for normal, delayed-review, delayed-recommendation, failed-review, and failed-recommendation scenarios. Include expected browser observations and exact implementation file paths.

- [ ] **Step 3: Replace project documentation**

  Rewrite README for Northstar setup and current routes. Document server/client boundaries, feature ownership, cache policy, database commands, and why the old topic/notebook architecture was removed.

- [ ] **Step 4: Record and execute the smoke checklist**

  In `docs/verification/foundation-catalog.md`, record environment, commands, URLs, expected evidence, and observed result for database bootstrap, catalog/search, streaming, isolated failure, not-found, theme appearance, responsive layouts, and JavaScript-disabled navigation.

- [ ] **Step 5: Final slice verification**

  Run `pnpm format:check`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`, and `pnpm why three @react-three/fiber`. Confirm the old topic routes return the global not-found experience.

- [ ] **Step 6: Commit**

  Commit as `docs: establish executable systems lab foundation`.
