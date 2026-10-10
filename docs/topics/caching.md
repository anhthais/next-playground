# Caching

Topic 7 treats freshness as an ownership contract. Each cache layer stores a different representation, uses a different key, and needs a named invalidator.

## Layers

Request memoization deduplicates work inside one render. The Data Cache stores reusable server data. The Full Route Cache stores server route output. The Router Cache holds client navigation state. HTTP/CDN caching controls reusable network responses.

## Rules

- Public cache keys include every response-shaping public input.
- Personalized reads are request-bound and usually use `no-store`.
- Tags invalidate resources; paths invalidate rendered route contracts.
- A mutation invalidates only the data it successfully changed.
- Measure hit rate, stale rate, invalidation lag, origin load, and stampedes.

## Exercises

1. Compare a public policy with a personalized resource.
2. Trigger a tag invalidation and locate the affected layer.
3. Trigger a path invalidation and compare route/router behavior.
4. Use client navigation and identify its local cache contract.
5. Explain why static output is not a privacy boundary.
