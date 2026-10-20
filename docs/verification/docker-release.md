# Docker release verification

Verification target: `northstar-app`, built from the repository multi-stage Dockerfile.

Record the release probe with:

```sh
docker compose build app migrate
docker compose --profile tools run --rm migrate
docker compose up -d --wait app
docker compose exec -T app id
curl -i http://localhost:3000/api/health
curl -i http://localhost:3000/api/ready
```

Expected runtime identity is the non-root `nextjs` user (UID 1001). The image starts `.next/standalone/server.js`, and health/readiness must both return 200 with PostgreSQL available. Stopping only PostgreSQL leaves liveness at 200 and changes readiness to 503 within the documented timeout.

The catalog → cart → checkout → owned order flow uses the same named PostgreSQL volume as local development. Restarting `app` must preserve it. The image intentionally retains process-local cache semantics; horizontal cache coordination is a documented non-goal.

## Observed on 2026-10-16

- Built `next-playground-app` from the standalone `runner` target and `next-playground-migrate` from the explicit migration target.
- Migration completed twice without schema drift or seed side effects.
- Runtime identity was `uid=1001(nextjs)`; `server.js` and `.next/static` were present, while `docs/plans` was absent.
- Storefront, health, and readiness returned 200 with PostgreSQL available.
- Restarting the app preserved the PostgreSQL order count.
- With PostgreSQL stopped, health remained 200 and readiness returned 503 with a correlation id; both containers recovered healthy after PostgreSQL restarted.
