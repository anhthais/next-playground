# Observability service

## Overview

Observability connects requests, actions, handlers, runtime events, and logs through a bounded request id without exposing sensitive application data.

## Features

- Request-id validation and generation in Proxy
- Structured server logging
- Runtime event persistence with bounded metadata
- Framework error capture through instrumentation
- Non-blocking, allowlisted client navigation telemetry
- Correlated health, readiness, mutation, and lab evidence

## Flow

Proxy forwards the accepted request id and returns it to callers. Server boundaries reuse the request context. Non-critical observations run through `after()` and cannot change product outcomes. Runtime evidence expires after seven days.

## Practices

- Allowlist event kinds and metadata keys.
- Never record cookies, secrets, addresses, raw forms, raw webhook bodies, or database URLs.
- Keep telemetry failure isolated from application responses.
- Use request ids for correlation rather than embedding sensitive context.
- Bound retained evidence by size and lifetime.

## Verification

See [final critical paths](../verification/final-critical-paths.md) and [health and readiness](../operations/health-and-readiness.md).

## Todo

- Add an external telemetry exporter only with an explicit redaction and sampling policy.
- Define longer-term aggregation separately from short-lived lab evidence.
