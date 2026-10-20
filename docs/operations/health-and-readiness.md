# Health and readiness

Northstar exposes separate operational boundaries:

- `GET /api/health` is dependency-free liveness. It returns the configured `APP_VERSION`, never queries PostgreSQL, and is suitable for container health checks.
- `GET /api/ready` is traffic readiness. It executes `select 1` against PostgreSQL and returns `503` within the 1,500 ms application timeout when the dependency is unavailable.

Both responses use `Cache-Control: no-store`. An unready response includes only the request id needed to correlate server logs. Readiness observations are written after the response through `after()`; telemetry failure does not change endpoint status.

## Operator probes

```sh
curl -i http://localhost:3000/api/health
curl -i http://localhost:3000/api/ready
```

Expected healthy responses are `200 {"status":"ok","build":"..."}` and `200 {"status":"ready"}`. During PostgreSQL maintenance, health remains `200` while readiness becomes `503 {"status":"unready","requestId":"..."}`.
