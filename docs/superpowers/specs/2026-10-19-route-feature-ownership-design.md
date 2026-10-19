# Route and Feature Ownership Refactor

## Goal

Make component ownership predictable without weakening the existing domain boundaries. Route-only presentation belongs beside its route in a direct `_components` directory. Domain data access, mutation policy, cache behavior, shared models, and genuinely cross-route domain UI remain under `features`.

This refactor changes file ownership and imports. It must preserve URLs, rendering behavior, loading and error boundaries, server and client component boundaries, action behavior, cache behavior, and the visible interface.

## Ownership rules

### `app`

`app` owns Next.js route conventions and presentation used by one route or one route segment:

- `page`, `layout`, `loading`, `error`, `not-found`, `default`, metadata, and route handlers
- page compositions
- route-specific forms and editors
- route-specific controls, pagination, focus behavior, and structured data output
- route-specific skeletons and CSS modules

Every page-only component lives in a direct `_components` directory beneath the closest route segment that owns it.

### `features`

`features/<domain>` owns domain behavior and contracts:

- repositories and services
- server actions and mutation policy
- cached read gateways
- query and mutation hooks shared across routes
- domain contracts and types
- domain presentation reused by multiple route trees

Moving a component into `app` does not move the action, repository, service, cache, or model that supplies it.

### `components`

`components/ui` remains the home of reusable shadcn primitives. `components/<custom-component>` owns reusable compositions that are neither route-specific nor part of one business domain.

## File moves

### Account routes

- Move `features/account/components/account-overview.tsx` to `app/(account)/account/_components/account-overview.tsx`.
- Move `features/account/components/activity-feed.tsx` to `app/(account)/account/@activity/_components/activity-feed.tsx`.
- Move `features/account/components/session-control.tsx` to `components/dev-settings/session-control.tsx`, because it is developer chrome composed only by Dev Settings.

Account repositories and the demo-session action remain in `features/account`.

### Storefront home and product routes

- Move `features/catalog/components/catalog-home.tsx` to `app/(storefront)/_components/catalog-home.tsx`.
- Move the following product-page compositions into `app/(storefront)/products/[slug]/_components`:
  - `product-detail.tsx`
  - `product-json-ld.tsx`
  - `product-recommendations.tsx`
  - `product-reviews.tsx`

Keep `product-card.tsx`, `product-grid.tsx`, `product-media.tsx`, and `stock-status.tsx` in `features/catalog/components`. They are domain presentation shared by home, search, recommendations, product detail, or intercepted quick view routes.

### Search route

Move the complete route-owned search presentation into `app/(storefront)/search/_components`:

- `search-form.tsx`
- `search-controls.tsx`
- `search-results.tsx`
- `product-list.tsx`
- `product-list.module.css`
- `search-pagination.tsx`
- `search-result-focus.tsx`
- `search-view-switch.tsx`

Search parsing, serialization, pagination calculations, catalog reads, and catalog models remain in `features/catalog` because they express domain and URL contracts used by the route components.

### Checkout route

Move `checkout-form.tsx` and `checkout-summary.tsx` from `features/checkout/components` to `app/(storefront)/checkout/_components`.

Checkout actions, repository logic, transaction behavior, and result types remain in `features/checkout`.

### Orders routes

Move `features/orders/components/order-detail.tsx` to `app/(account)/orders/[orderId]/_components/order-detail.tsx`.

Keep `features/orders/components/order-list.tsx` because both the standalone orders page and account `@orders` slot use it. Order repositories and types remain in `features/orders`.

### Studio route

Move `inventory-editor.tsx` and `product-editor.tsx` from `features/studio/components` to `app/(studio)/studio/products/[productId]/_components`.

Studio actions, authorization, mutation logic, repository access, and types remain in `features/studio`.

### Labs routes

Move page-only lab presentation to its owning route:

- `evidence-panel.tsx` to `app/labs/rendering/_components`
- `request-timeline.tsx` to `app/labs/request-lifecycle/_components`
- `runtime-status.tsx` to `app/labs/runtime/_components`

Keep `routing-probe.tsx` in `features/labs/components` because it is deliberately mounted across product, quick-view, account, and lab routes. Keep `implementation-map.tsx` because two lab routes share it.

### Shared region error

Move `features/catalog/components/region-error.tsx` to `components/region-error/region-error.tsx`. It is a generic reusable composition used by catalog, account, and labs and has no catalog-specific behavior.

## Dependency correction

Catalog reviews and recommendations currently import fault-injection behavior from `features/labs/scenario.ts`. Move the scenario utility to `lib/labs/scenario.ts` and update all consumers. This makes the dependency direction explicit: product routes and lab routes may consume development infrastructure, while the catalog domain no longer depends on the labs feature.

The environment gate remains unchanged. Fault injection must stay disabled unless the existing labs environment setting permits it.

## Import and test updates

Update route imports, relative imports inside moved components, and path assertions in tests. Remove empty `components` directories after all consumers have moved. Do not add barrel exports; direct imports keep server and client boundaries visible and avoid accidental bundle expansion.

Tests that assert source paths should point at the new route-local files. Behavioral assertions should remain unchanged.

## Verification

Run the following after the moves:

1. Search for imports of every old path and confirm none remain.
2. Run the focused action-toast feedback test after updating its path fixtures.
3. Run the repository test suite.
4. Run ESLint and TypeScript checks.
5. Run the production Next.js build.
6. Inspect the final tree to confirm route-only components are in direct `_components` directories and no empty legacy directories remain.

## Out of scope

- Changing page appearance or interaction behavior
- Changing route URLs or route groups
- Rewriting domain APIs
- Replacing TanStack Query or Zustand ownership
- Modifying database, cache, authorization, or transaction semantics
- Renaming public component APIs unless required to resolve a move
