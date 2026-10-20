# Service guides

Northstar groups documentation by responsibility rather than framework feature. Each guide introduces the service, summarizes its features and flow, records required practices, links verification evidence, and lists known follow-up work.

| Service                                             | Responsibility                                                                        |
| --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [Catalog](catalog.md)                               | Public product discovery, search, product detail, metadata, and cached reads          |
| [Cart and checkout](cart-and-checkout.md)           | Server-seeded cart state, optimistic mutations, inventory locking, and order creation |
| [Accounts and orders](accounts-and-orders.md)       | Demo identity, authorization, account regions, and owned order reads                  |
| [Studio](studio.md)                                 | Admin product and inventory mutations, preview, and cache invalidation                |
| [Catalog webhooks](webhooks.md)                     | Signed external catalog events, replay protection, and invalidation                   |
| [Observability](observability.md)                   | Request correlation, structured logs, runtime events, telemetry, and probes           |
| [Systems labs](labs.md)                             | Executable evidence over production code paths and allowlisted failure scenarios      |
| [Runtime and operations](runtime-and-operations.md) | Environment contracts, database lifecycle, standalone release, health, and readiness  |
