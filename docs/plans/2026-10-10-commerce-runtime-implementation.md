# Commerce Runtime Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add secure demo sessions, durable cart, transactional checkout, order history, Studio mutations, and observable cache consistency to the existing storefront.

**Architecture:** Server Actions are public mutation boundaries backed by a server-only DAL and PostgreSQL transactions. Client islands provide optimistic and pending feedback, while database state, mutation receipts, and cache tags remain authoritative.

**Tech Stack:** Existing Northstar stack plus jose for signed sessions, React 19 form APIs, Next.js Server Actions, Cache Components, Drizzle transactions, and PostgreSQL row locking.

**Spec:** `docs/specs/2026-10-10-commerce-runtime.md`

## Global Constraints

- No unit, integration, or browser test framework; verify only static gates and critical flows.
- Treat every Server Action as a directly reachable POST endpoint: authenticate, authorize, validate, and minimize returned data.
- `proxy.ts` is optimistic navigation gating only; security decisions live in the DAL and mutation functions.
- Cart, session, and order reads are uncached runtime data.
- Use `updateTag` for Studio read-your-own-writes and `revalidateTag(tag, 'max')` for external stale-while-revalidate events.
- Never trust submitted prices, totals, roles, user ids, or inventory counts.
- Checkout stock decrement and order creation occur in one database transaction with idempotency.
- Client optimistic state must reconcile to the action result or refreshed server state.

## Review Focus

- Missing, expired, malformed, or forged session cookies must resolve to anonymous without exposing token details.
- A shopper requesting another user's order must receive not-found or forbidden without disclosing existence.
- Two checkouts racing for one stock item must create at most one successful order.
- Reusing an idempotency key with a different cart payload must return a conflict, not the old success blindly.
- A failed optimistic cart mutation must visibly roll back to authoritative quantity and preserve an actionable error.

---

### Task 1: Commerce Schema and Signed Demo Sessions

**Files:**

- Modify: `package.json`
- Modify: `pnpm-lock.yaml`
- Modify: `.env.example`
- Modify: `lib/env/server.ts`
- Modify: `lib/db/schema.ts`
- Create: `drizzle/0001_commerce_runtime.sql`
- Create: `lib/auth/types.ts`
- Create: `lib/auth/session.ts`
- Create: `lib/auth/dal.ts`
- Create: `features/account/actions/select-demo-user.ts`
- Create: `features/account/components/session-control.tsx`
- Create: `proxy.ts`

**Interfaces:**

- Produces tables: `carts`, `cartItems`, `orders`, `orderItems`, and `mutationReceipts`.
- Produces: `type SessionClaims = { userId: string; expiresAt: string }`.
- Produces: `readSession(): Promise<SessionClaims | null>`.
- Produces: `verifySession(): Promise<Viewer>` and `requireRole(role: 'shopper' | 'admin'): Promise<Viewer>` memoized per render with React `cache`.
- Produces: `selectDemoUserAction(formData: FormData): Promise<void>`.

- [ ] **Step 1: Add session dependency and schema**

  Add `jose`. Extend environment validation with `SESSION_SECRET` of at least 32 bytes. Add commerce tables, unique cart-item and idempotency constraints, order snapshots, timestamps, and mutation receipt metadata without storing raw secrets.

- [ ] **Step 2: Implement signed HTTP-only sessions**

  Sign only opaque user id and expiry, use `httpOnly`, `sameSite=lax`, secure-in-production, bounded expiry, and constant cookie naming. Read role and user status from PostgreSQL on every authoritative verification.

- [ ] **Step 3: Implement the server-only DAL**

  Mark modules with `server-only`, select only safe viewer fields, redirect for page-level unauthenticated access where appropriate, and return authorization failures from actions without relying on layout checks.

- [ ] **Step 4: Add demo identity switching**

  Expose seeded shopper/admin choices without passwords, set the signed cookie in a Server Action, and refresh the current route. Label the mechanism as demo-only in the UI and docs.

- [ ] **Step 5: Add optimistic proxy gating**

  Redirect obvious anonymous `/account`, `/orders`, and `/studio` requests.
  Do not infer role from the session token or query the database in Proxy; keep
  every role and resource check in the DAL.

- [ ] **Step 6: Verify session boundaries and commit**

  Manually inspect cookie flags, expired/forged cookie behavior, shopper/admin route redirects, and direct protected page requests. Run format, lint, and type checking. Commit as `feat: add signed demo sessions and commerce schema`.

### Task 2: Durable Cart Domain

**Files:**

- Create: `features/cart/types.ts`
- Create: `features/cart/repository.ts`
- Create: `features/cart/actions.ts`
- Create: `features/cart/components/add-to-cart-form.tsx`
- Create: `features/cart/components/cart-line.tsx`
- Create: `features/cart/components/cart-view.tsx`
- Create: `features/cart/components/cart-summary.tsx`
- Create: `app/(storefront)/cart/page.tsx`
- Create: `app/(storefront)/cart/loading.tsx`
- Create: `app/(storefront)/cart/error.tsx`
- Modify: `app/(storefront)/products/[slug]/page.tsx`
- Modify: `components/ui/site-header.tsx`

**Interfaces:**

- Produces: `getOrCreateCart(viewerId: string): Promise<Cart>`.
- Produces: `getCartView(viewerId: string): Promise<CartView>`.
- Produces action results: `CartActionState = { status: 'idle' | 'success' | 'validation-error' | 'conflict' | 'failure'; message?: string; cart?: CartView; fieldErrors?: Record<string, string[]> }`.
- Produces: `addCartItem`, `setCartItemQuantity`, and `removeCartItem` Server Actions with `(previousState, formData)` signatures compatible with `useActionState`.

- [ ] **Step 1: Implement authoritative cart queries and writes**

  Join current product price and inventory on reads. Clamp only through explicit validation errors; never silently change requested quantities. Delete zero-quantity lines and reject archived products.

- [ ] **Step 2: Implement action boundaries**

  Verify shopper session, parse Zod payloads, perform database writes, record mutation receipts, and return discriminated serializable results. Do not throw expected validation or stock conflicts.

- [ ] **Step 3: Build progressively enhanced cart forms**

  Keep add/update/remove functional as native Server Action forms. Add compact Client Components only for pending state and `useOptimistic` quantity feedback.

- [ ] **Step 4: Reconcile optimistic state**

  On success use returned authoritative cart data or refresh; on conflict/failure restore server quantity and announce the message with an accessible live region.

- [ ] **Step 5: Verify cart critical paths and commit**

  Verify add, repeated add, update, remove, sold-out rejection, quantity above stock, reload persistence, disabled JavaScript, forged product id, and optimistic rollback. Run quality gates. Commit as `feat: add durable optimistic cart`.

### Task 3: Transactional and Idempotent Checkout

**Files:**

- Create: `features/checkout/types.ts`
- Create: `features/checkout/repository.ts`
- Create: `features/checkout/actions.ts`
- Create: `features/checkout/components/checkout-form.tsx`
- Create: `features/checkout/components/checkout-summary.tsx`
- Create: `app/(storefront)/checkout/page.tsx`
- Create: `app/(storefront)/checkout/error.tsx`
- Create: `app/(storefront)/checkout/success/[orderId]/page.tsx`
- Create: `docs/verification/checkout-concurrency.md`

**Interfaces:**

- Produces: `CheckoutInput = { idempotencyKey: string; shippingName: string; shippingAddress: string }`.
- Produces: `CheckoutResult = { status: 'success'; orderId: string } | { status: 'validation-error' | 'stock-conflict' | 'idempotency-conflict' | 'failure'; message: string; fieldErrors?: Record<string, string[]> }`.
- Produces: `checkoutAction(previousState: CheckoutResult | null, formData: FormData): Promise<CheckoutResult>`.

- [ ] **Step 1: Implement checkout transaction**

  Lock cart and inventory rows in stable order, reload prices, reject stale/empty carts, verify stock, decrement available quantities, create order snapshots, clear cart lines, and write the mutation receipt before commit.

- [ ] **Step 2: Enforce idempotency semantics**

  Bind idempotency key to shopper, cart, and a deterministic payload fingerprint. Return the prior successful order for an exact replay; return conflict when the same key has a different fingerprint.

- [ ] **Step 3: Build checkout UI**

  Generate the idempotency key server-side, support progressive form submission, show pending state with `useFormStatus`, and redirect only after success has been persisted.

- [ ] **Step 4: Verify duplicate and concurrent attempts**

  Use two browser sessions against a seeded final-stock product. Submit concurrently, confirm one success and one stock conflict, inspect inventory/order rows, then repeat an identical successful request and confirm no second order.

- [ ] **Step 5: Record evidence and commit**

  Record commands, session setup, row snapshots, and observed outcomes in `docs/verification/checkout-concurrency.md`. Run quality gates and commit as `feat: add transactional idempotent checkout`.

### Task 4: Account and Order Ownership

**Files:**

- Create: `features/orders/types.ts`
- Create: `features/orders/repository.ts`
- Create: `features/orders/components/order-list.tsx`
- Create: `features/orders/components/order-detail.tsx`
- Create: `app/(account)/layout.tsx`
- Create: `app/(account)/account/page.tsx`
- Create: `app/(account)/orders/page.tsx`
- Create: `app/(account)/orders/[orderId]/page.tsx`
- Create: `app/(account)/orders/[orderId]/not-found.tsx`

**Interfaces:**

- Produces: `listOrdersForViewer(viewerId: string): Promise<readonly OrderSummary[]>`.
- Produces: `getOrderForViewer(viewerId: string, orderId: string): Promise<OrderDetail | null>`.

- [ ] **Step 1: Implement ownership-filtered order reads**

  Include viewer id in the database predicate rather than loading by order id and checking later. Return snapshot values, not live product prices or names.

- [ ] **Step 2: Build account and order routes**

  Verify session near each data read, render useful empty history, and use not-found for an absent or non-owned order without disclosing which case occurred.

- [ ] **Step 3: Verify authorization and commit**

  Verify shopper order history, another shopper's direct order URL, anonymous access, admin behavior, and archived-product snapshots. Run quality gates and commit as `feat: add protected order history`.

### Task 5: Product and Inventory Studio

**Files:**

- Create: `features/studio/types.ts`
- Create: `features/studio/repository.ts`
- Create: `features/studio/actions.ts`
- Create: `features/studio/components/product-editor.tsx`
- Create: `features/studio/components/inventory-editor.tsx`
- Create: `app/(studio)/studio/layout.tsx`
- Create: `app/(studio)/studio/page.tsx`
- Create: `app/(studio)/studio/products/[productId]/page.tsx`
- Create: `app/(studio)/studio/error.tsx`
- Modify: `lib/cache/tags.ts`

**Interfaces:**

- Produces: `updateProductAction(previousState, formData): Promise<StudioActionState>`.
- Produces: `updateInventoryAction(previousState, formData): Promise<StudioActionState>`.
- Produces: `StudioActionState` with success, validation, conflict, forbidden, and failure variants.

- [ ] **Step 1: Implement admin-only Studio repositories**

  Fetch draft and published records uncached, expose explicit editable DTOs, and use an updated-at version field for conflict detection.

- [ ] **Step 2: Implement authorized actions**

  Validate role inside each action, parse all fields server-side, reject stale editor versions, write mutation receipts, and call product/category tags only after commit.

- [ ] **Step 3: Apply consistency policy**

  Use `updateTag(productTag(id))` and relevant catalog/category tags after product publication or price changes. Inventory changes update only tags whose visible availability state changed.

- [ ] **Step 4: Build Studio forms**

  Use server-rendered defaults, `useActionState` for field errors and conflicts, clear success status, and a direct link to the public product when published.

- [ ] **Step 5: Verify Studio boundaries and commit**

  Verify shopper denial by direct action and URL, admin edit, stale-editor conflict, publication transition, price freshness, and stock-state boundary changes. Run quality gates and commit as `feat: add cache-aware product studio`.

### Task 6: Mutation and Caching Labs

**Files:**

- Create: `features/labs/mutation-evidence.ts`
- Create: `features/labs/cache-evidence.ts`
- Create: `app/labs/mutations/page.tsx`
- Create: `app/labs/caching/page.tsx`
- Modify: `app/labs/page.tsx`
- Create: `docs/verification/commerce-runtime.md`
- Modify: `README.md`
- Modify: `docs/data-and-cache-ownership.md`

**Interfaces:**

- Produces: `getLatestMutationEvidence(viewerId: string): Promise<MutationEvidence | null>` with redacted key fingerprint.
- Produces: `compareProductFreshness(productId: string): Promise<{ cached: ProductStamp; database: ProductStamp }>`.

- [ ] **Step 1: Build mutation evidence**

  Show action, outcome, affected entities, idempotency fingerprint, cache tags, and request id from the real receipt row. Never show full payload, cookie, or idempotency key.

- [ ] **Step 2: Build cache evidence**

  Display cached and direct-database timestamps side by side, then link to the same Studio actions used by administrators. Explain observed immediate versus stale-while-revalidate behavior with actual timestamps.

- [ ] **Step 3: Document and execute critical smoke verification**

  Record session selection, cart rollback, duplicate checkout, stock contention, ownership denial, Studio update, and cache invalidation outcomes in `docs/verification/commerce-runtime.md`.

- [ ] **Step 4: Final slice verification and commit**

  Run `pnpm format:check`, `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`. Commit as `feat: expose commerce runtime evidence`.
