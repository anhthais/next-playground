# Routing and Delivery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply intercepting routes, parallel slots, Draft Mode, metadata, Open Graph images, sitemap, robots, structured data, and partial-prefetch decisions to the working commerce application.

**Architecture:** Advanced route conventions compose alternate presentations around the same feature DTOs. Public cached reads, uncached preview reads, and request-produced routing evidence remain explicit so modal navigation and draft content cannot alter canonical product behavior.

**Tech Stack:** Existing Northstar stack, Next.js 16 intercepting/parallel routes, Draft Mode, Metadata APIs, ImageResponse, Cache Components, and React Suspense.

**Spec:** `docs/specs/2026-10-10-routing-delivery.md`

## Global Constraints

- No unit, integration, or browser test framework; use critical browser, HTTP, metadata, and database inspection only.
- Share product feature components between full page and quick view; do not duplicate data contracts or mutation logic.
- Soft navigation may render a modal, but a direct request to the canonical product URL must render the full page.
- Every parallel route slot has a `default.tsx`; protected slot data authorizes inside the slot or DAL.
- Draft Mode entry is protected, target paths are resolved from known product records, and preview reads never populate public caches.
- Public metadata and discovery include only published products.
- Structured data is serialized safely and never interpolates untrusted JSON text into HTML.

## Review Focus

- Refreshing a modal URL must render the full product page rather than an empty overlay shell.
- Navigating away from an intercepted route must clear the modal slot on soft navigation.
- Missing `default.tsx` state must never turn an account hard refresh into an accidental 404.
- Invalid preview token, non-product target, or non-admin caller must not set the Draft Mode cookie.
- Draft and archived product data must never appear in public metadata, sitemap, JSON-LD, or cached catalog output.

---

### Task 1: Product Quick View with Intercepting Routes

**Files:**

- Create: `app/(storefront)/search/layout.tsx`
- Create: `app/(storefront)/search/@quickView/default.tsx`
- Create: `app/(storefront)/search/@quickView/[...catchAll]/page.tsx`
- Create: `app/(storefront)/search/@quickView/(..)products/[slug]/page.tsx`
- Create: `app/(storefront)/search/@quickView/(..)products/[slug]/error.tsx`
- Create: `features/catalog/components/product-quick-view.tsx`
- Create: `components/ui/modal.tsx`
- Modify: `features/catalog/components/product-card.tsx`

**Interfaces:**

- Consumes: `getPublishedProductBySlug(slug)` and shared product media/price/stock components.
- Produces: `Modal({ children, returnHref }: { children: ReactNode; returnHref: string })`.

- [ ] **Step 1: Add the quick-view slot**

  Make the search layout render `children` and `quickView`. Return `null` from default and catch-all slot routes so unrelated soft navigation closes stale modal content.

- [ ] **Step 2: Build the intercepted product route**

  Resolve the same published product DTO as the canonical page, call `notFound()` when absent, and render a compact quick view inside the modal with a visible canonical full-page link.

- [ ] **Step 3: Implement accessible modal behavior**

  Use one small Client Component for focus containment, initial focus, Escape, backdrop dismissal, scroll locking, router back, and focus restoration. Preserve semantic product content as server-rendered children.

- [ ] **Step 4: Link search cards through Next navigation**

  Keep the destination `/products/[slug]`; interception determines presentation. Do not create a separate quick-view URL or client-maintained selection state.

- [ ] **Step 5: Verify navigation modes and commit**

  Verify soft open, direct URL, refresh while open, back, forward, Escape, focus loop, focus restoration, navigation to another route, disabled JavaScript, unknown product, and modal-region error. Run quality gates and commit as `feat: add intercepted product quick view`.

### Task 2: Parallel Account Dashboard

**Files:**

- Replace: `app/(account)/account/page.tsx`
- Create: `app/(account)/account/layout.tsx`
- Create: `app/(account)/account/default.tsx`
- Create: `app/(account)/account/@orders/page.tsx`
- Create: `app/(account)/account/@orders/default.tsx`
- Create: `app/(account)/account/@orders/loading.tsx`
- Create: `app/(account)/account/@orders/error.tsx`
- Create: `app/(account)/account/@activity/page.tsx`
- Create: `app/(account)/account/@activity/default.tsx`
- Create: `app/(account)/account/@activity/loading.tsx`
- Create: `app/(account)/account/@activity/error.tsx`
- Create: `features/account/repository.ts`
- Create: `features/account/components/account-overview.tsx`
- Create: `features/account/components/activity-feed.tsx`

**Interfaces:**

- Produces: `getAccountOverview(viewerId: string): Promise<AccountOverview>`.
- Produces: `getAccountActivity(viewerId: string): Promise<readonly ActivityItem[]>`.
- Consumes: ownership-filtered order summaries from Commerce Runtime.

- [ ] **Step 1: Define independent slot responsibilities**

  Keep profile overview in `children`, recent orders in `@orders`, and mutation/order activity in `@activity`. Each slot verifies the viewer through the DAL before querying.

- [ ] **Step 2: Add loading, error, and hard-refresh defaults**

  Give each slot an independent fallback and error boundary. Ensure every unmatched slot, including implicit children state where required, has an intentional default.

- [ ] **Step 3: Avoid redundant session and data reads**

  Rely on request-memoized `verifySession`; start independent slot queries within their own subtrees and keep session access below the account shell.

- [ ] **Step 4: Verify slot behavior and commit**

  Verify initial load, hard refresh, soft navigation, one delayed slot, one failed slot, anonymous access, shopper ownership, and mobile stacking. Run quality gates and commit as `feat: add parallel account dashboard`.

### Task 3: Secure Product Draft Mode

**Files:**

- Modify: `.env.example`
- Modify: `lib/env/server.ts`
- Modify: `features/catalog/repository.ts`
- Create: `features/catalog/preview.ts`
- Create: `app/api/draft/route.ts`
- Create: `app/api/draft/disable/route.ts`
- Create: `components/ui/preview-banner.tsx`
- Modify: `app/layout.tsx`
- Modify: `features/studio/components/product-editor.tsx`
- Modify: `app/(storefront)/products/[slug]/page.tsx`

**Interfaces:**

- Produces: `getPreviewProductBySlug(slug: string): Promise<ProductDetail | null>` with no shared cache directive.
- Produces: `resolveProductForRequest(slug: string): Promise<{ product: ProductDetail | null; preview: boolean }>`.
- Produces: `GET /api/draft?secret=<token>&slug=<product-slug>` and `POST /api/draft/disable`.

- [ ] **Step 1: Add preview secret validation**

  Require a strong `DRAFT_MODE_SECRET`. Compare supplied and configured secrets without logging either value. Reject absent, invalid, or ambiguous slug values.

- [ ] **Step 2: Resolve redirect targets from the database**

  Look up the requested product by exact slug, require an admin session, enable Draft Mode only after both checks pass, and redirect to the internally constructed `/products/${product.slug}` path.

- [ ] **Step 3: Separate public and preview reads**

  Keep public product functions cached and published-only. Use a distinct uncached preview repository path after reading `draftMode().isEnabled`; never pass preview data into public cache functions.

- [ ] **Step 4: Add preview entry and exit UI**

  Add a Studio preview link using the protected handler and a global preview banner with a POST exit form. Do not use a prefetched Link to disable Draft Mode.

- [ ] **Step 5: Verify preview isolation and commit**

  Verify valid admin preview, draft product visibility, exit, shopper denial, bad secret, unknown slug, attempted external target, cookie flags, public not-found after exit, and unchanged public cache timestamps. Run quality gates and commit as `feat: add isolated product draft mode`.

### Task 4: Metadata, Discovery, and Structured Data

**Files:**

- Modify: `app/layout.tsx`
- Modify: `app/(storefront)/products/[slug]/page.tsx`
- Replace: `app/(storefront)/products/[slug]/opengraph-image.tsx`
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`
- Create: `features/catalog/metadata.ts`
- Create: `features/catalog/components/product-json-ld.tsx`
- Modify: `features/catalog/repository.ts`

**Interfaces:**

- Produces: `buildProductMetadata(product: ProductDetail, canonicalBase: URL): Metadata`.
- Produces: `buildProductJsonLd(product: ProductDetail): ProductJsonLd`.
- Produces: `listPublishedProductDiscoveryEntries(): Promise<readonly ProductDiscoveryEntry[]>`.

- [ ] **Step 1: Establish metadata base and canonical policy**

  Validate `APP_URL` in server environment, set root `metadataBase`, title template, description, and canonical conventions. Never derive canonical host from untrusted request headers.

- [ ] **Step 2: Generate product metadata from shared reads**

  Reuse request-local product data between page and metadata, emit canonical/Open Graph/Twitter fields for published products, and return non-indexable/not-found behavior for unavailable products.

- [ ] **Step 3: Generate product Open Graph images**

  Render product name, category, formatted price, availability, and local media with bounded text and deterministic layout. Keep fonts/assets available in the build/runtime environment.

- [ ] **Step 4: Add JSON-LD safely**

  Construct a typed object, serialize with `<` escaped as `\u003c`, include canonical URL, image, offers, currency, price, and schema availability, and omit unsupported optional values.

- [ ] **Step 5: Add sitemap and robots**

  Include only published canonical products/categories in sitemap. Disallow Studio, Labs, preview handlers, cart, checkout, account, orders, and internal API paths in robots.

- [ ] **Step 6: Verify discovery output and commit**

  Inspect HTML/head and HTTP output for published, draft, archived, sold-out, and missing products; validate JSON-LD syntax; inspect sitemap, robots, and OG images. Run quality gates and commit as `feat: add product discovery metadata`.

### Task 5: Prefetch Policy and Routing Evidence Lab

**Files:**

- Modify: `next.config.ts`
- Modify: `features/catalog/components/product-card.tsx`
- Modify: `features/catalog/components/cursor-link.tsx`
- Create: `features/labs/routing-evidence.ts`
- Create: `features/labs/components/routing-probe.tsx`
- Create: `app/labs/routing/page.tsx`
- Modify: `app/labs/page.tsx`
- Create: `docs/verification/routing-delivery.md`
- Modify: `README.md`
- Modify: `docs/architecture.md`

**Interfaces:**

- Produces: `RoutingEvidence = { requestId: string; navigationHint: 'hard' | 'soft-expected'; presentation: 'full-page' | 'quick-view' | 'parallel-account'; preview: boolean; dataPolicy: 'public-cached' | 'preview-uncached'; matchedSlots: readonly string[] }`.

- [ ] **Step 1: Enable and document partial prefetching**

  Enable `partialPrefetching` only with `cacheComponents: true`. Use default app-shell prefetch for ordinary links and opt into `prefetch={true}` only for high-intent product links where the per-link server work is justified.

- [ ] **Step 2: Add server-produced routing evidence**

  Attach evidence at route-tree render points: canonical product page, intercepted quick view, account slots, and preview product read. Label expected navigation mode from the route entry rather than measuring client animation.

- [ ] **Step 3: Build routing lab scenarios**

  Provide links and reload instructions for quick-view soft/hard navigation, account slots, public product, and preview product. Show matched presentation, slots, preview flag, and data policy with implementation file maps.

- [ ] **Step 4: Execute critical routing verification**

  Record desktop/mobile keyboard behavior, direct versus soft product navigation, back/forward, slot refresh, preview security, metadata, sitemap, robots, and prefetch network observations in `docs/verification/routing-delivery.md`.

- [ ] **Step 5: Final slice quality gates and commit**

  Run `pnpm format:check`, `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`. Commit as `feat: complete advanced routing and delivery`.
