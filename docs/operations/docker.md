# Standalone Docker operations

The release path separates schema migration from application startup. The `runner` target contains the Next standalone server and static assets, runs as UID 1001, and never seeds data. The `migrator` target is an explicit operator tool with the checked-in SQL migrations.

## Local release sequence

```sh
docker compose up -d --wait db
docker compose --profile tools run --rm migrate
docker compose up -d --build --wait app
curl http://localhost:3000/api/health
curl http://localhost:3000/api/ready
```

Set `APP_PORT` when port 3000 is occupied. Supply strong, distinct `SESSION_SECRET`, `DRAFT_MODE_SECRET`, and `CATALOG_WEBHOOK_SECRET` values outside local development. `APP_VERSION` should be the immutable release identifier.

Product routes are enumerated during the Next build, so the builder needs a read-only catalog connection. Compose defaults `BUILD_DATABASE_URL` to the PostgreSQL port exposed on `host.docker.internal`; CI must provide its own reachable build database URL.

The default Next cache is process-local. A multi-instance deployment requires a shared cache handler and coordinated tag invalidation; that distributed design is intentionally outside this repository.

## Failure behavior

- Missing or invalid required environment values stop the process with a clear validation error.
- `/api/health` tests the process only.
- `/api/ready` returns `503` when PostgreSQL is unavailable.
- Migrations are idempotent and must complete before directing traffic to a new release.
