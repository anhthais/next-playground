# Next.js Playground

A production-shaped study repo for learning modern Next.js through isolated,
runnable topics.

The interface follows the documented
[Precision Editorial design system](./docs/design-system.md). New routes should
reuse its semantic tokens and shared primitives before introducing local visual
patterns.

Users can choose `System`, `Light`, or `Dark` appearance and pair it with an
Indigo, Emerald, Amber, Violet, Cyan, Rose, Graphite, or a custom accent
palette. The zero-dependency theme system stores preferences locally and
applies them before hydration without making routes user-specific.

## Routes

- `/` — topic catalog.
- `/topics/<slug>` — one explicit route for each learning topic.

Current topics:

- `/topics/image-font-optimization` — image geometry, responsive delivery, and
  font loading.
- `/topics/data-fetching` — server-first resource contracts, cache decisions,
  and request concurrency.
- `/topics/streaming` — rendering boundaries, user-perceived loading, and an
  executable Boundary Planner for shell, streamed, and isolated-error regions.
- `/topics/search-pagination` — normalized URL state, search contracts, and
  cursor-aware pagination.
- `/topics/data-mutations` — validated server writes, idempotency, optimistic
  state, and recoverable failures.
- `/topics/caching` — cache-layer ownership, freshness contracts, and targeted
  invalidation.
- `/topics/seo` — metadata, canonical identity, indexability, structured data,
  and crawl control.

Every topic is an executable lesson: change the controls, inspect the browser
behavior, and then read the colocated implementation and production notes.

Each topic follows a stable learning flow: hero, principles, mental model,
interactive notebook, production patterns, and ship checklist. See the
[canonical topic anatomy](./docs/design-system.md#canonical-topic-anatomy)
before adding a route.

## Project structure

```text
app/
  _components/           Root-route private components
  _lib/                  Topic registry and root-route types
  topics/<slug>/         Explicit topic route
    _components/         Components owned by that topic
    _lib/                Topic content, constants, and types
components/ui/           UI shared by multiple routes
docs/topics/             Concept notes and exercises
public/images/topics/    Topic-owned static assets
```

An underscore-prefixed folder is a private implementation detail and does not
create a URL segment. Keep route files focused on metadata and page composition.

## Contributing notes

- Keep the landing Runtime Core inside `app/_components/runtime-core`; load
  Three.js/R3F only through its dynamic client boundary.
- Keep routes server-first, topic code colocated, and styling on semantic theme
  tokens.
- Use shared `InteractiveNotebook`, `CodeBlock`, and `CodeExample` primitives;
  never add route-local color overrides for their internals.
- Use readable multi-line JSX and run `pnpm format`, `pnpm lint`,
  `pnpm exec tsc --noEmit`, and `pnpm build` before handoff.

## Add a topic

1. Add its typed navigation entry to `app/_lib/topic-registry.ts`.
2. Create `app/topics/<slug>/page.tsx` with route-specific metadata.
3. Keep topic-only components and data under that route's `_components` and
   `_lib` folders.
4. Place static assets under `public/images/topics/<slug>`.
5. Add the deep-dive guide under `docs/topics/<slug>.md`.
6. Move code into `components/ui` or another shared module only after multiple
   routes consume it.
7. Review `docs/design-system.md` and verify the theme checklist.
8. Preserve the canonical topic anatomy; add a new primitive only when it has
   genuine reuse across topics.

## Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Use readable, multi-line JSX. Prettier and ESLint are integrated into the
project checks, so run `pnpm format` before `pnpm check`.
