# SEO

Topic 8 treats technical SEO as a route contract rather than a collection of tags. A public URL should describe one validated resource, expose one stable identity, and emit crawl signals that agree with what the user can see.

## The route contract

For every renderable URL, answer these questions in order:

1. Does the requested public resource exist?
2. Which normalized URL owns this content?
3. Should this exact URL be indexed?
4. May crawlers follow links from it?
5. Does its visible content qualify for structured data?

This order matters. A missing resource must terminate through `notFound()` before the application publishes a canonical detail URL or JSON-LD. A private resource must be protected by authentication and authorization; `robots` directives are advisory, not a security boundary.

## Metadata inheritance and replacement

Next.js resolves metadata from the root layout through nested layouts to the leaf page. Nested scalar values such as `title` override earlier values. Nested objects can also be replaced, so route authors should not assume that every Open Graph field declared by a parent survives a child declaration.

Use static `metadata` when values are known at build time. Use `generateMetadata` when metadata depends on route params, search params, or fetched records. Both APIs belong to Server Components.

In Next.js 16, `params` and `searchParams` are promises:

```tsx
export async function generateMetadata({ params }: PageProps<'/guides/[slug]'>) {
  const { slug } = await params;
  const guide = await getPublicGuide(slug);

  if (!guide) notFound();

  return {
    title: guide.title,
    description: guide.summary,
  } satisfies Metadata;
}
```

Keep the metadata fetch aligned with the page fetch. Next.js can memoize compatible fetches during a render, but your data layer still needs stable keys and consistent visibility rules.

## Canonical policy

A canonical URL names the preferred public identity for equivalent or near-duplicate content. It is not a redirect and it does not make private content safe.

Build absolute canonical URLs from two trusted inputs:

- A configured, trusted site origin.
- Normalized route state returned by your application or data store.

Do not derive the origin from arbitrary request headers, and do not append raw query strings. For a validated guide record, use its normalized slug. For low-value filter combinations, canonicalize to a curated landing page and decide explicitly whether those combinations should be indexed.

## Query indexation

Search, sorting, and filtering can create an unbounded URL space. The default production policy in this topic is:

- Curated landing page: indexable and self-canonical.
- Arbitrary filtered results: `noindex, follow` and canonical to the curated landing page.
- Empty or invalid filters: normalize, redirect, or return a deliberate not-found response.

`noindex, follow` lets crawlers discover linked public resources while preventing the current filtered page from becoming a competing search result. Real policies depend on whether a filter page has unique demand, stable content, and editorial value.

## Robots and sitemap responsibilities

`app/robots.ts` publishes crawl guidance. Use it to point at the sitemap and discourage crawling of irrelevant URL spaces. It cannot enforce access control and should never be the only protection for private routes.

`app/sitemap.ts` should enumerate durable, canonical public URLs. Generate it from public records rather than every route permutation the frontend can render. For large inventories, split sitemaps using the metadata route conventions supported by the installed Next.js version.

This topic displays `robots.ts` and `sitemap.ts` as code artifacts only. It intentionally does not activate those routes for the playground domain.

## JSON-LD safety and parity

Structured data must describe visible public content. Do not emit article, product, breadcrumb, or organization claims that the page does not substantiate.

When embedding JSON-LD, serialize the object and escape `<` so user-controlled text cannot terminate the script element:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  }}
/>
```

Prefer a typed schema object and validate rich results with the search engine tooling relevant to your audience. Never emit JSON-LD for private, missing, or unverified content.

## Social previews

Open Graph and Twitter metadata are another view of the same resource contract. Their title, description, URL, and image should match the public page. Generated images need stable dimensions, readable text, sensible fallbacks, and cache behavior appropriate to their source data.

Treat social preview testing as a release concern. Platform caches can preserve stale previews after a deploy, so verify both first publication and later content updates.

## Production failure modes

- Publishing a canonical URL before confirming that a dynamic record exists.
- Making every query combination indexable.
- Using request host headers as the canonical origin without a trust boundary.
- Returning private data with `noindex` but without authorization.
- Emitting JSON-LD that diverges from visible page content.
- Replacing inherited Open Graph metadata accidentally in a nested route.
- Including redirects, missing resources, or non-canonical URLs in the sitemap.

## Exercises

1. In the Search Preview Inspector, compare the canonical and robots decisions for a public detail route and filtered results.
2. Add a fifth scenario for a paginated category landing page and justify whether page two should self-canonicalize.
3. Extend the preview contract with Open Graph image eligibility, then prevent private and missing routes from producing an image URL.
4. Write a route policy for a retired guide that has a direct replacement. Compare redirecting it with returning `notFound()`.
5. Create a typed JSON-LD object for the public guide and prove that every field appears in visible content.
