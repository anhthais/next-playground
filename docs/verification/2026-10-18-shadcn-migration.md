# shadcn UI migration verification

## Baseline before migration

- Date: 2026-10-18.
- Stack: Next.js 16.3.4, React 19.2.8, Tailwind CSS 4, pnpm 12.3.4.
- The initial `pnpm build` failed during product page-data collection because PostgreSQL was stopped (`ECONNREFUSED`). `docker compose up -d --wait db` restored the project's database service, and the unchanged application then built successfully.
- Baseline `.next/static/chunks`: 27 files, 779,053 bytes (raw file length, not transfer size). This is a coarse asset-total comparison, not a per-route JavaScript budget.
- `pnpm dlx shadcn@latest` resolved shadcn CLI 4.22.0. Directly invoking its cached Node entry point completed the dry run and generated the reviewed components.

## Foundation

- `shadcn` CLI 4.22.0 generated 20 Base UI components plus Toggle (a Toggle Group dependency) with `base-nova` style. The registry install listed only `cn`; source imports also required `@base-ui/react`, `class-variance-authority`, `lucide-react`, and `tw-animate-css`, so those were installed explicitly.
- Resolved runtime versions: `@base-ui/react` 1.9.0, `class-variance-authority` 0.7.1, `cn` 0.5.0, `lucide-react` 1.58.0, `tw-animate-css` 1.4.0.
- Northstar light/dark theme tokens now supply shadcn semantic colors and acrylic fallbacks. The generated components remain unused by routes at this stage. The post-foundation `.next/static/chunks` total is 27 files, 836,852 bytes; the added Tailwind utility definitions account for a portion before any controls are mounted.
- Theme-contract tests passed (2/2), as did `pnpm check` and `pnpm build`.

## Migration results

- Shared links/buttons, fields, cards, badges, alerts, and feedback now compose shadcn components while route actions remain in their existing owners. Navigation anchors retain link semantics.
- Search sort, demo identity, and Studio status use shadcn Native Select directly. The Search form submits exactly one `sort` field. Search view and pagination use shadcn styles and structure with real URL links.
- The header uses shadcn Navigation Menu and mobile Sheet; intercepted quick view uses Dialog; cart removal uses Alert Dialog; developer settings uses a Popover in its existing floating position; appearance uses Toggle Group. Specialized route and scroll logic remains local.
- Dedicated loading layouts and storefront route skeletons use shadcn Skeleton. The old custom dropdown state/CSS, modal and drawer focus mechanics, obsolete button styles, and duplicate skeleton sweep were removed. Acrylic surfaces have opaque reduced-transparency and unsupported-filter fallbacks; the global reduced-motion rule also covers generated animations.
- Full `pnpm check`, 33 focused tests (`pnpm exec tsx --test tests/*.test.ts`), and `pnpm build` passed. Production HTTP checks returned 200 for `/`, `/search?sort=price-asc`, `/products/aurora-desk-lamp`, `/cart`, `/cart/remove?productId=test`, `/checkout`, `/account`, `/orders`, `/studio`, `/labs`, `/labs/routing`; an unknown path returned 404. Search HTML contained one named native `sort` control, shadcn pagination, and a real cursor-based Next link.
- Final `.next/static/chunks`: 32 files, 1,200,319 bytes raw. This is 421,266 bytes above the pre-migration baseline (about 54%). The increase followed adding the requested interactive Base UI primitives and their Tailwind styles; the count includes chunks for all routes, not code transferred on a single route. No route was converted wholesale to a Client Component. Search view links remain static to avoid an unnecessary Toggle Group client island.
- Whole-branch review led to an accessible Popover title and 44 px touch targets for the mobile Sheet close button, Search view links, and pagination controls. The subsequent `pnpm check`, 33 tests, and production build passed.
- Browser-only checks remain unverified: opening/closing the Sheet, Dialog, Alert Dialog, and Popover with keyboard and touch; focus restoration; light/dark and reduced-transparency visual inspection at mobile and desktop widths. The available browser automation surface was blocked in this session, so production HTTP/SSR and code-level checks are the available evidence.

## Direct selector correction

- Search sort, demo identity, and Studio status now import shadcn Native Select directly. The local `SelectionControl` hydration and value synchronization wrapper and unused shadcn Select source were removed.
- The native controls preserve their form names and selected values without JavaScript. The Labs routing disclosure remains native `<details>` because it works without hydration and has no bespoke interaction code.
- All 34 focused tests, `pnpm check`, and `pnpm build` passed after this correction. Search production HTML contained one named `sort` select with `price-asc` selected; Home, Search, Account, and Studio returned 200, and an unknown path returned 404.
- Removing the unused Select and hydration wrapper reduced `.next/static/chunks` from 1,200,319 to 1,117,704 raw bytes (82,615 bytes less). This is a site-wide static asset count, not a per-route transfer measurement.
