# Runtime and operations service

## Overview

Runtime and operations own validated environment contracts, database lifecycle, release migration, standalone containers, and traffic health signals.

## Features

- Validated server and client environment variables
- Checked-in Drizzle SQL migrations and development seed
- Explicit release migration command
- Multi-stage standalone Docker image running as UID 1001
- Dependency-free liveness and bounded PostgreSQL readiness
- Build identity in operational responses

## Flow

Development starts PostgreSQL, applies migrations, and seeds explicitly. Releases run `pnpm release:migrate` before directing traffic to the standalone web process. `/api/health` reports process liveness without querying dependencies; `/api/ready` executes a bounded PostgreSQL probe.

## Practices

- Never migrate or seed during web-process startup.
- Keep release identifiers immutable.
- Supply secrets outside source control and use distinct values per environment.
- Keep health dependency-free and readiness dependency-aware.
- Treat the default process-local Next cache as a single-instance constraint.

## Verification

See [Docker operations](../operations/docker.md), [health and readiness](../operations/health-and-readiness.md), and [Docker release verification](../verification/docker-release.md).

## Todo

- Add a shared cache handler before multi-instance deployment.
- Add deployment-specific secret management, rollout, backup, and restore procedures.
