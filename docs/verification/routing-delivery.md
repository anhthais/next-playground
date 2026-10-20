# Routing and Delivery Verification

## Critical scenarios

- From `/search`, select a product: the URL becomes `/products/<slug>` while search remains behind
  an accessible quick-view dialog.
- Reload that URL: the canonical full product page renders without an overlay.
- Confirm Escape, backdrop click, Back, Forward, Tab wrapping, and focus restoration.
- Confirm `/account` renders profile, orders, and activity slots on hard refresh and mobile.
- As an admin, enter preview from Studio, inspect a draft product, then exit through the banner.
- Confirm invalid secrets, shoppers, and unknown slugs do not set the Draft Mode cookie.
- Inspect canonical, Open Graph, Twitter, JSON-LD, `/sitemap.xml`, and `/robots.txt` output.
- In DevTools, compare default shell prefetch with product-card `prefetch={true}` requests.

## Automated gates

Run `pnpm check`, `pnpm exec tsx --test tests/*.test.ts`, and `pnpm build`.
