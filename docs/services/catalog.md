# Catalog service

## Overview

The catalog service owns public product discovery and product render models. PostgreSQL is authoritative; `features/catalog/cache.ts` is the cached public-read gateway, while preview reads bypass public caches.

## Features

- Featured catalog landing page
- URL-owned search, sorting, category filtering, view selection, and pagination
- Product detail with independently streamed reviews and recommendations
- Intercepted product quick view from search
- Product metadata, JSON-LD, sitemap entries, and generated Open Graph images
- Draft Mode reads for authorized Studio preview

## Flow

Storefront routes parse and normalize URL state, call catalog cache or repository functions, and compose route-local UI. `features/catalog/repository.ts` returns render DTOs and does not expose database rows. Semantic product, category, and catalog tags connect reads to Studio and webhook invalidation.

## Practices

- Keep public cached functions free of cookies and headers.
- Keep search state serializable and canonical in the URL.
- Use Server Components by default and isolate independent streamed regions with Suspense and error boundaries.
- Return not-found for missing or unpublished public products.
- Keep page-only presentation under the owning route `_components` directory.

## Verification

See [foundation catalog](../verification/foundation-catalog.md) and [routing delivery](../verification/routing-delivery.md).

## Todo

- Add a shared cache handler before horizontal multi-instance deployment.
- Add production search indexing only when PostgreSQL search is no longer sufficient.
