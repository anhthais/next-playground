# Accounts and orders service

## Overview

Accounts provide signed demo identity and server-authoritative roles. Orders enforce ownership at query time and expose account summaries plus dedicated order pages.

## Features

- Signed HTTP-only demo session cookie
- Shopper and admin identity switching
- Server-side role lookup through the data access layer
- Parallel account activity and order regions
- Owned order list and detail access
- Optimistic proxy redirects for obvious anonymous navigation

## Flow

The session contains identity and expiry only. `lib/auth/dal.ts` resolves current user status and role from PostgreSQL. Account and order routes authorize before reading; order queries include ownership constraints so another shopper's identifier does not disclose existence.

## Practices

- Treat Proxy as navigation assistance, never as authorization.
- Authorize every protected read and mutation at its server boundary.
- Keep roles and account status out of trusted client state.
- Return not-found or an equivalent non-disclosing result for unowned resources.
- Never log session cookies or signed token contents.

## Verification

See [commerce runtime](../verification/commerce-runtime.md) and [final critical paths](../verification/final-critical-paths.md).

## Todo

- Replace demo identity switching with a real identity provider before external use.
- Define account recovery and session revocation when persistent user accounts are introduced.
