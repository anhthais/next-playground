# Topic 3: Streaming

Streaming is the rendering discipline behind a simple product question: what
can a person see and use while slower server work is still running?

In a traditional blocking server render, one slow dependency delays the whole
response. With the App Router, React can send a useful shell first, keep a
fallback in place for a slow region, and reveal that region when its Server
Component resolves. The goal is not to make every page animate through a
loading state. The goal is to choose a reveal order that preserves orientation,
task progress, geometry, and recovery.

## How this differs from Topic 2: Data Fetching

Topic 2 asks how to start, parallelize, cache, invalidate, and recover data
requests. It is about the resource lifecycle.

This topic asks what the user receives while those requests are unresolved. It
is about the rendering lifecycle.

The topics meet at a Suspense boundary, but they answer different questions:

| Data Fetching                                     | Streaming                                             |
| ------------------------------------------------- | ----------------------------------------------------- |
| Which server reads are independent?               | Which screen regions can arrive later?                |
| What freshness and invalidation contract applies? | What remains useful before a slow region resolves?    |
| Is a waterfall real or accidental?                | Where should the fallback and recovery boundary live? |
| How should a resource fail?                       | How much of the route should a failure replace?       |

First remove accidental request waterfalls. Then use streaming to avoid hiding
already-available work behind the remaining, legitimate slow work.

## The mental model: shell, boundary, reveal

On an initial request, Next.js and React can deliver two related streams:

1. The HTML stream paints the layout, navigation, static content, and Suspense
   fallbacks as they become available.
2. The React Server Component (RSC) payload describes the Server Component tree
   and completed server output. React uses it to reconcile the UI and later
   hydrate Client Components where interactivity is needed.

When an async Server Component inside a Suspense boundary resolves, React can
stream its completed result and replace the matching fallback without waiting
for unrelated boundaries. On a client-side navigation, Next.js generally sends
the RSC payload for the update rather than a complete new HTML document.

The browser-visible result is progressive rendering: a stable shell appears,
then slower regions reveal in an intentional order. Streaming does not make a
slow database query faster; it stops that query from unnecessarily hiding work
that is ready.

## Route loading versus nested Suspense

`loading.tsx` is a route-segment fallback. Put it next to a segment's
`page.tsx`, and Next.js wraps that segment and its children in a Suspense
boundary. This is a good route-level loading state when the page cannot become
meaningful until its main data is ready. Layouts above the segment can still
render, so navigation has a stable place to live.

```tsx
// app/dashboard/loading.tsx
export default function Loading() {
  return <DashboardSkeleton />;
}
```

Nested `<Suspense>` is more precise. Use it when a page shell or primary task
is useful before a secondary region arrives.

```tsx
import { Suspense } from 'react';

export default function DashboardPage() {
  return (
    <DashboardShell>
      <PrimarySummary />
      <Suspense fallback={<ActivitySkeleton />}>
        <ActivityFeed />
      </Suspense>
    </DashboardShell>
  );
}
```

Keep the boundary close to the dynamic read it protects. A full-route fallback
is valid when nothing useful can render yet; it is counterproductive when it
hides a completed dashboard, form, or primary result because one optional feed
is slow. Match a fallback's dimensions to its final region so the reveal does
not cause layout shift.

## Static shells and dynamic work

The static shell is the part of the route that can render before slow async or
request-bound work resolves: layouts, navigation, already-known content, and
fallback UI. A useful shell gives the user context and an action path; it is
not merely a decorative skeleton.

Dynamic work includes uncached reads and request-bound APIs such as
`cookies()`, `headers()`, `params`, and `searchParams`. Push that access down to
the component that needs it. If a layout or page awaits it too early, everything
below can lose the opportunity to render as part of the shell. Start work early,
but resolve the value inside the smallest meaningful Suspense boundary.

Caching and prerendering can make portions of the shell available before a
request. They do not replace boundary design. Treat the shell as a product
contract even when it is served quickly from a cache.

## Server and runtime constraints

Streaming UI is a React rendering behavior; choosing Node.js or Edge is a
deployment decision based on the server dependencies that supply each region.

- Use a Node.js runtime when your route depends on Node APIs, a native driver,
  or a package that assumes the Node environment.
- Use the Edge runtime only when every imported dependency is compatible with
  Web APIs and the runtime's supported modules. Edge does not support native
  Node APIs, direct `require`, or packages that rely on them.
- Verify the deployed platform's buffering, timeout, and streaming support.
  Local progressive rendering does not prove that every proxy or CDN will
  preserve the same behavior.
- Keep runtime-dependent code on the server side. A Client Component should
  receive the minimal serializable data it needs, not a database client or a
  Node-only helper.

An error after the first HTML chunk cannot change the response status that was
already sent. Use a nearby error boundary to replace the failed region,
preserve the stable shell, and record enough context to investigate the failure.

## Run the Boundary Planner

Open `/topics/streaming` and use the Boundary Planner to assign each region one
of three states:

- **Block** makes the region necessary for the shell.
- **Stream** keeps its fallback visible until the region reveals after the
  shell.
- **Error** models a local recovery state while the other rows remain useful.

The planner uses fixed durations for navigation, primary content, and activity.
It is **deterministic and not a network-level streaming emulator**. It teaches
boundary decisions and reveal timing; it does not emit HTTP chunks, model
browser buffering, or measure a real server response. Inspect a production
route with browser DevTools and observability traces before drawing performance
conclusions.

## Exercises

1. **Find the first useful screen.** Choose the dashboard region a user must
   see before they can orient or act. Set only that work and navigation to
   **Block** in the planner. Explain why activity can stream later.
2. **Compare a broad and narrow boundary.** Wrap an entire dashboard in one
   Suspense boundary, then move the boundary to the activity feed. List the
   completed UI that the broad fallback hides and sketch a geometry-preserving
   `ActivitySkeleton`.
3. **Design route loading deliberately.** Create a hypothetical
   `app/inbox/loading.tsx`. State what the inbox cannot do until its core data
   arrives, then identify one nested region that should use its own Suspense
   boundary instead of the route fallback.
4. **Push a dynamic read down.** Start with a page that awaits `cookies()` at
   the top level. Refactor the example so navigation remains in the shell and a
   user menu resolves the cookie promise behind a nearby boundary. Describe why
   the shell changes.
5. **Plan runtime and failure recovery.** Pick a feed backed by a Node-only
   database library. Choose its runtime, then set Activity to **Error** in the
   planner and write the copy, retry behavior, logging fields, and preserved UI
   for its local error boundary.

## Ship checklist

- Reserve final geometry in every fallback; validate the reveal under a slow
  connection without layout shift.
- Make loading and recovery states understandable without color alone, and
  announce meaningful state changes when needed.
- Keep boundaries narrow enough to preserve completed, task-critical UI.
- Trace shell and boundary timings in production, rather than assuming the
  local development response matches deployment behavior.
- Verify each server dependency against the selected Node or Edge runtime.
- Test a late-region failure after the shell has been sent and confirm the
  rest of the route remains useful.

For current framework behavior and deployment caveats, consult the versioned
Next.js documentation that ships with the project before applying these
patterns to a production route.
