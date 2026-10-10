# Topic 2: Data Fetching

Data fetching in modern Next.js is a lifecycle decision, not simply a choice
between `fetch` and a client library. Start by locating the boundary: Server
Components are the default place to read private data, shape the response, and
control caching. Add a Client Component only when the user needs browser-side
interaction.

This topic is a runnable playground. The local simulator under
`/api/playground/data-fetching/[resource]` gives the browser deterministic
latency, success, empty, and failure responses. It is deliberately not a fake
database: the endpoint is read-only and makes timing behavior observable
without hiding persistence assumptions.

## Lesson map

The route follows the shared topic anatomy: core model, mental model,
interactive notebook, production patterns, then ship checklist. Run the network
lab to compare an actual sequential critical path with a parallel one, then use
the strategy notebook to decide whether a waterfall is accidental, required, or
better handled by streaming.

## Mental model

1. Start independent work as early as possible.
2. Use `Promise.all` when requests have no dependency.
3. Keep real dependencies sequential; removing a real dependency creates bugs.
4. Decide freshness explicitly: static, time-based, on-demand, or dynamic.
5. Put Suspense around slow, non-critical regions so the shell can stream.
6. Treat errors, empty states, auth, and observability as part of the fetch.

## Cache and revalidation

The cache policy belongs with the resource contract. Time-based revalidation is
useful for content that can be briefly stale. On-demand invalidation is a better
fit when a mutation knows exactly which tag or path changed. Dynamic reads are
appropriate for request-bound data such as a user session, but should not be a
default substitute for understanding cache behavior.

The exact defaults and APIs can evolve with the Next.js release. Check the
versioned Next.js documentation before copying a cache example into a real
application.

## Streaming and Suspense

A Suspense boundary is a product boundary. Its fallback should preserve the
shape of the final content and communicate what is loading. Avoid wrapping the
entire page in one boundary when a slow recommendation panel can stream
independently from a usable primary result.

## Run the network lab

Open `/topics/data-fetching`, choose `sequential` or `parallel`, and select a
response outcome. Keep the browser Network panel open while pressing **Run
scenario**. With the default 420ms latency, sequential requests should have a
critical path close to two network windows while parallel requests should
complete near one.

The lab deliberately reports an error without blanking the whole page. In a
real application, pair this behavior with an error boundary, logging, request
IDs, and a product decision about stale content.

## Production recipe

```tsx
async function Page() {
  const [account, activity] = await Promise.all([getAccount(), getActivity()]);

  return <AccountView account={account} activity={activity} />;
}
```

This is safe only when the two reads are independent. If `getActivity` needs
an account ID, keep the dependency sequential and document why the waterfall is
real. For slow non-critical content, move the dependent component behind a
nearby Suspense boundary and give its fallback the same geometry as the final
content.

## Cache model used here

The repository keeps the current explicit fetch model rather than enabling
Cache Components globally. Demonstrate `cache: "force-cache"`,
`cache: "no-store"`, `next.revalidate`, and tags in recipes; do not imply that
one default applies to every Next.js release. Next.js 16 also has the opt-in
Cache Components model (`use cache`, `cacheLife`, `cacheTag`), which should be
treated as a deliberate migration topic rather than silently mixed into this
lab.

## Production checklist

- Trace independent requests and remove accidental waterfalls.
- Keep credentials and server-only SDKs out of the client graph.
- Pass minimal serializable props across the server/client boundary.
- Define cache ownership and invalidation for every mutable resource.
- Add loading, error, empty, unauthorized, and stale states.
- Measure TTFB, server duration, cache hit rate, and perceived loading behavior.
- Test slow networks and failure responses, not only the happy path.
