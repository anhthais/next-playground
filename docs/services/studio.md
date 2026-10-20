# Studio service

## Overview

Studio is the admin surface for product and inventory mutation. It owns validation, authorization, mutation receipts, preview entry, and read-your-own-writes cache behavior.

## Features

- Product editing
- Inventory adjustment
- Draft, published, and archived product states
- Authorized Draft Mode preview
- Mutation receipts with safe metadata
- Immediate semantic cache updates after successful transactions

## Flow

Route-local editors submit Server Actions in `features/studio/actions.ts`. Actions require the admin role, validate input, complete database transactions, record bounded receipts, and call `updateTag` only after durable writes. Preview entry validates the requested product before enabling Draft Mode.

## Practices

- Re-authorize inside every action.
- Validate identifiers, versions, numeric bounds, and status values on the server.
- Complete the database transaction before cache invalidation.
- Store hashes and bounded metadata rather than raw submitted values.
- Keep field errors near their controls and action outcomes in toasts.

## Verification

See [commerce runtime](../verification/commerce-runtime.md), [routing delivery](../verification/routing-delivery.md), and [final critical paths](../verification/final-critical-paths.md).

## Todo

- Add conflict-resolution UI if concurrent editorial use becomes common.
- Add media management when products are no longer seeded with local assets.
