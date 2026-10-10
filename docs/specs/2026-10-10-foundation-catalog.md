# Foundation and Catalog — Scoped Specification

**Parent:** [Commerce Systems Lab](./2026-10-10-commerce-systems-lab-program.md)
**Outcome:** A database-backed storefront with catalog, product detail, URL
search, real loading/error states, and the new application shell.

## Scope

This slice establishes infrastructure and one complete read path. It removes
the old topic experience atomically, then replaces `/` with a useful product
catalog. The application must not spend an intermediate commit with both topic
and product architectures treated as current.

## User flows

- Browse featured and recent products on `/`.
- Filter and sort products at `/search` with canonical URL search parameters.
- Open `/products/[slug]` and see product media, price, stock state, details,
  streamed reviews, and streamed recommendations.
- Reach a route-level not-found state for an unknown slug and a recoverable
  error state for an allowlisted lab failure.
- Switch System/Light/Dark appearance without affecting server rendering.

## Architecture

- `features/catalog/repository.ts` is the only product-read gateway used by
  pages and labs.
- Search parsing is a pure typed contract. The URL owns `q`, `category`,
  `sort`, and `cursor`; invalid values normalize to documented defaults.
- Catalog pages are Server Components. The search form uses native GET
  navigation; only optional instant input feedback may be a Client Component.
- Product identity and hero content use cached reads. Reviews and personalized
  recommendations are independent Suspense regions so neither delays the
  product shell or the other region.
- Local product assets exercise `next/image` responsive sizing, stable aspect
  ratio, priority for the primary image, and lazy delivery for the rest.
- Geist remains loaded with `next/font`; no remote asset is required at runtime.

## Data model in this slice

Create `categories`, `products`, `product_images`, `inventory_items`,
`reviews`, and `users`. Products have unique slugs, integer price amounts,
currency, status, description, timestamps, and category ownership. Images have
explicit width, height, alt text, order, and local path. Inventory stores
available and reserved counts with a non-negative constraint.

## Next.js concepts proven

- Route groups, private folders, dynamic segments, generated route types, and
  asynchronous `params`/`searchParams`.
- Server and Client Component boundaries.
- Parallel data fetching and Suspense streaming.
- `loading.tsx`, `error.tsx`, `not-found.tsx`, and `generateStaticParams`.
- Cache Components with product/category cache tags and explicit lifetimes.
- Dynamic metadata and generated product Open Graph images.
- Image and font optimization in a product context.

## Evidence in `/labs`

`/labs/rendering` must link to a real product and show request id, shell render
time, separate review/recommendation completion times, response status, and the
source modules responsible. An allowlisted `scenario` cookie may add bounded
latency or fail one streamed region when labs are enabled. The storefront
still handles the failure through the same production boundary.

## Failure behavior

Database unavailability produces the nearest route error boundary and a logged
request id. A failed recommendation region does not remove product details. A
failed primary product query fails the route. Empty search returns a useful
zero state; malformed search parameters normalize rather than crash.

## Acceptance criteria

- A fresh `docker compose up` database can be migrated and seeded repeatedly.
- Home, search, and seeded product pages render from PostgreSQL.
- Search state is shareable by URL and back/forward navigation is correct.
- Product details appear before delayed reviews and recommendations.
- Unknown products render the product not-found UI.
- The rendering lab reports actual timestamps from the rendered request.
- Old topic routes, topic UI, Runtime Core, custom palettes, and old topic docs
  are gone; Three.js is absent from the dependency graph.
- Formatting, lint, type checking, and production build pass.
- A focused browser smoke verifies home, URL search, a seeded product, streaming
  regions, the product not-found path, and one isolated streamed failure.

## Out of scope

Cart writes, checkout, admin editing, intercepting routes, webhook
revalidation, production telemetry export, and final Docker packaging belong
to later slices.
