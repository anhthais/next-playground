# Foundation catalog verification

Verified locally on 2026-10-11 with Docker PostgreSQL, the Next.js
development server on port 3000, and `LABS_ENABLED=1`.

## Commands

```text
docker compose up -d --wait db
pnpm db:migrate
pnpm db:seed
pnpm format:check
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm why three @react-three/fiber
```

## Observed critical paths

| Check                   | Expected                                                      | Observed                                                             |
| ----------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------- |
| Database bootstrap      | Repeatable migration and seed                                 | Three migrations applied; eight published products                   |
| `/`                     | Catalog from PostgreSQL                                       | HTTP 200 with Northstar catalog                                      |
| `/search`               | URL-owned GET search baseline                                 | HTTP 200; form remains server-first                                  |
| Seeded product          | Product shell and streamed regions                            | `/products/aurora-desk-lamp` returned HTTP 200                       |
| Generated OG image      | Product-specific PNG                                          | Two seeded products returned different PNG hashes at 1200×630        |
| Rendering evidence      | Actual shell, review, and recommendation timestamps           | All three timestamps rendered from server boundaries                 |
| Delayed reviews         | Review boundary completes later without delaying sibling data | Normal response ~390ms; delayed review response ~1152ms              |
| Isolated review failure | Product/lab shell survives the failed region                  | HTTP 200; server recorded only the intentional review-boundary error |
| Unknown legacy route    | Global not-found                                              | Removed learning route returned HTTP 404                             |
| Appearance              | System, Light, and Dark remain locally persisted              | Static/theme checks passed; visual browser inspection remains manual |

Timing values are diagnostic rather than performance budgets. They establish
that the allowlisted delay executes at the intended server boundary.

## Manual browser checks

- Submit search with JavaScript disabled and confirm the GET URL remains
  shareable.
- Use browser back/forward across filter and pagination changes.
- Confirm the streamed review fallback appears before delayed review content.
- Confirm the client error boundary exposes its retry control after an
  intentional review or recommendation failure.
- Inspect 390px, 768px, 1024px, and 1440px layouts for horizontal overflow.
- Switch System, Light, and Dark and confirm focus states remain visible.
