# Acrylic redesign verification

The approved design is implemented in the current checkout. The route audit used the Next.js 16.3.4 production build and local `next start` on 2026-10-17.

## Checks

- `pnpm format:check`, `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build` passed after cleanup.
- `pnpm exec tsx --test tests/*.test.ts` passed all 20 focused tests. The navigation test includes intercepted quick view selection.
- Direct HTTP requests returned 200 for Home, Search (including filtered grid state), a seeded product, Cart, the removal confirmation route, Checkout, Labs, a lab subroute, robots, sitemap, health, and readiness. An unknown route returned 404. Account, Orders, and Studio returned the expected 307 sign-in redirect for an anonymous request.
- The build still emits the parallel account routes, the intercepted product route, product Open Graph images, Draft Mode handlers, sitemap, and API routes. These routes and their default slots remain in place.

## Cleanup decisions

- Removed unused `Button`, `Field`, `StatusMessage`, and `CursorLink` components after finding no imports or runtime references.
- Removed the two route-group layouts after confirming they had become pass-through wrappers. The Search and Account layouts remain because they compose parallel slots; the Studio layout remains because it supplies its page container.
- Removed superseded `.region-error` and `.quick-view-error` selectors. The shared `StateView` now presents those states. The `.status-message` selector remains because routes and commerce components still use it directly.
- Kept `/api/draft`, its disable handler, all parallel-slot defaults, intercepting routes, metadata, sitemap, and labs routes because they have external or Next.js routing responsibilities.

## Visual and interaction limit

Browser automation was blocked by the environment's UI security policy during this design session. Desktop and mobile light/dark screenshots, pointer and keyboard flows, no-JavaScript submission, reduced-motion behavior, and preview-banner scroll positioning were therefore not visually verified. Static checks, component tests, the production build, and direct HTTP route checks passed; the browser-dependent checks remain for a permitted manual session.
