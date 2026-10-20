# Systems labs service

## Overview

Systems labs expose executable evidence from the same rendering, cache, mutation, routing, and runtime paths used by the product. They are observation surfaces rather than duplicate demonstrations.

## Features

- Rendering and Suspense evidence
- Cache freshness comparison
- Redacted mutation receipt inspection
- Routing, interception, slot, and preview evidence
- Request lifecycle timelines
- Runtime, build, database, and cache-scope status
- Allowlisted delay and failure scenarios

## Flow

Routes under `app/labs` compose bounded readers from `features/labs`. Cross-route routing probes attach server-generated evidence to real product routes. Scenario cookies are read only when `LABS_ENABLED=1`; persisted operational evidence additionally requires an admin viewer.

## Practices

- Exercise production code paths rather than substitute implementations.
- Produce server or database evidence with request correlation.
- Keep fault injection server allowlisted and disabled by default.
- Provide expected observations and deterministic reset steps.
- Treat client animation and timers as presentation, not proof.

## Verification

See [lab authoring](../labs/authoring.md) and [final critical paths](../verification/final-critical-paths.md).

## Todo

- Add automated browser capture for routing and streamed fallback observations.
- Add reset controls where future labs mutate durable state.
