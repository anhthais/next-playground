# Data Mutations

Topic 5 treats a write as a state-transition contract. Server Actions provide transport, but the action must still validate inputs, authorize the actor, run one write, and invalidate only the data it owns.

## Core production rules

- Validate untrusted inputs at the server boundary; client validation is UX, not security.
- Authorize the actor for the exact resource being changed.
- Store an idempotency key with non-idempotent command outcomes.
- Reject stale versions instead of silently overwriting concurrent edits.
- Make optimistic UI reversible and preserve a retry path for transient failure.

## Exercises

1. Compare confirmed and optimistic behavior for a validation failure.
2. Run a conflict and identify the UI state that must remain trustworthy.
3. Explain why the same idempotency key must survive a retry.
4. Trace which tag or path a successful mutation should revalidate.
5. Test all notebook controls using only a keyboard.
