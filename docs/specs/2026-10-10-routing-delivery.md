# Routing and Delivery — Scoped Specification

**Parent:** [Commerce Systems Lab](./2026-10-10-commerce-systems-lab-program.md)
**Depends on:** Foundation and Commerce Runtime
**Outcome:** Advanced navigation, previews, metadata, discovery, and delivery
features applied to the existing commerce flows.

## User flows

- Open a product quick view from search as an intercepted modal while a direct
  product URL still renders the full product page.
- Navigate an account dashboard whose order summary and profile activity are
  independent parallel slots with correct hard-refresh fallbacks.
- Preview an unpublished Studio product through Draft Mode, then exit preview
  without leaking draft content to public catalog caches.
- Share product URLs with correct canonical, Open Graph, Twitter, JSON-LD,
  robots, and sitemap output.

## Architecture

The product quick view uses an intercepting route scoped to the search layout;
the canonical product page remains the source of truth and shares feature-level
presentation components. The modal is dismissible with router back behavior,
focus containment, Escape, and a visible full-page link.

Account uses named parallel slots only where content can load and fail
independently. Every slot defines `default.tsx`, loading, and error behavior so
hard refreshes do not produce unmatched-slot failures.

Draft Mode is enabled and disabled through protected Route Handlers. Preview
tokens are short-lived, signed, and validate a destination restricted to local
product routes. Draft reads are uncached and never share public product tags.

## Metadata and discovery contract

- Root metadata defines the production metadata base and title template.
- Product metadata is generated from the same catalog repository as the page.
- Unknown or unpublished public products are non-indexable or not found.
- Product Open Graph images are generated from product name, category, price,
  and local image assets.
- `sitemap.ts` includes only published canonical product and category URLs.
- `robots.ts` blocks Studio, labs, preview handlers, cart, checkout, account,
  and internal API routes.
- Product JSON-LD serializes values safely and includes availability based on
  current inventory state.

## Next.js concepts proven

- Intercepting and parallel routes, slots, `default.tsx`, modal routing, and
  hard-navigation behavior.
- Draft Mode, cookies, protected Route Handlers, and uncached preview data.
- Dynamic metadata, generated Open Graph images, sitemap, robots, canonical
  URLs, and structured data.
- Navigation prefetch choices and partial prefetching with Cache Components.

## Evidence in `/labs`

`/labs/routing` links to soft-navigation and hard-navigation variants and
reports which route tree rendered, which slots matched, whether Draft Mode was
active, and whether a product read came from public or preview policy. The lab
uses server-produced evidence attached to the request; it does not infer the
result from animation or client timers.

## Failure and security behavior

An invalid preview token returns 401 without enabling Draft Mode. An external
or malformed redirect target is rejected. Modal content errors remain inside
the intercepted boundary. Missing slot state uses `default.tsx`. Metadata
generation tolerates optional fields and never emits malformed JSON-LD.

## Acceptance criteria

- Soft navigation from search opens quick view; direct navigation renders the
  full page at the same canonical URL.
- Back, Escape, focus restoration, and no-JavaScript full-page navigation work.
- Account slots survive refresh and fail independently.
- Draft products appear only in a valid admin preview session and never enter
  public cached output, sitemap, or structured data.
- Metadata, Open Graph image, sitemap, robots, and JSON-LD assertions pass for
  published, unpublished, sold-out, and missing products.
- Routing lab evidence distinguishes soft, hard, public, and preview requests.

## Out of scope

Internationalized routing, multi-domain canonicalization, user-generated SEO
content, and a headless CMS are deferred.
