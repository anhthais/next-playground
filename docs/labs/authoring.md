# Systems Lab authoring

A lab is an executable observation surface over a real product path. It is not an article, demo animation, or substitute implementation.

Every lab must provide:

1. A concrete system boundary and a product control or link that triggers it.
2. Server-produced evidence with a correlation id and bounded timestamps or outcomes.
3. An implementation map pointing to the production files exercised.
4. Expected browser and terminal observations.
5. A deterministic reset path for changed cookies or database state.

Fault injection must use a server allowlist and remain unreachable unless `LABS_ENABLED=1`. Persisted operational evidence additionally requires an admin viewer. Evidence must never include cookies, secrets, addresses, database URLs, raw form bodies, or webhook bodies.

Client-side timers and decorative animation are not proof. A lab may visualize persisted data, but the evidence source must remain the same server, database, cache, routing, or runtime path used by the application.
