# Cart and checkout service

## Overview

The cart and checkout service owns authenticated cart state and transactional order creation. PostgreSQL remains authoritative across Server Components, route handlers, and client mutations.

## Features

- Server-rendered initial cart
- TanStack Query client cache seeded from the server result
- Optimistic quantity changes and removals with rollback
- Per-product mutation sequencing to reject stale responses
- Transactional inventory locking, order creation, cart clearing, and mutation receipts
- Idempotent checkout behavior

## Flow

The cart page reads the viewer's cart on the server. Browser mutations call authenticated `/api/cart` handlers through `features/cart/query-client.ts`; successful responses replace optimistic data with the canonical cart. Checkout uses a Server Action backed by the checkout repository transaction.

## Practices

- Re-authorize every handler and Server Action.
- Never trust submitted prices, totals, inventory, user ids, or roles.
- Keep currency in integer minor units with an ISO currency code.
- Roll back optimistic data on failure and show action feedback through toasts.
- Lock inventory and create the order in one transaction.

## Verification

See [commerce runtime](../verification/commerce-runtime.md) and [checkout concurrency](../verification/checkout-concurrency.md).

## Todo

- Replace the demo checkout surface when payment, tax, or shipping integrations are introduced.
- Add a browser-level concurrency harness if checkout becomes a production workflow.
