# Northstar documentation

This documentation describes the current application. Historical implementation plans and design specifications are intentionally kept as local, ignored working artifacts rather than maintained product documentation.

## Start here

- [Architecture](architecture.md) explains system boundaries and request flow.
- [Data and cache ownership](data-and-cache-ownership.md) defines authoritative state and invalidation policy.
- [Service guides](services/README.md) describe each product and platform service.
- [Operations](operations/docker.md) covers release containers, migrations, liveness, and readiness.
- [Lab authoring](labs/authoring.md) defines evidence and fault-injection rules.
- [Verification records](verification/final-critical-paths.md) capture observed critical paths.

## Documentation policy

- Update a service guide when its responsibilities, public flow, security boundary, or operational behavior changes.
- Keep implementation details close to the owning service instead of creating framework-topic articles.
- Record repeatable commands and expected outcomes in operations docs.
- Store dated observations under `verification`; do not present old observations as guarantees.
- Keep TODO sections limited to known, actionable gaps.
