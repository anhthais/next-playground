import type { MutationPrinciple, ShipCheck } from './types';

export const principles = [
  { number: '01', title: 'Validate at the boundary', detail: 'Treat every action input as untrusted.' },
  { number: '02', title: 'Authorize the actor', detail: 'Server transport never replaces permission checks.' },
  { number: '03', title: 'Design recovery', detail: 'Retry, rollback, and invalidation need an owner.' },
] as const satisfies readonly MutationPrinciple[];

export const shipChecks = [
  { label: 'Validate', detail: 'Parse and cap every input before it reaches a write.' },
  { label: 'Authorize', detail: 'Check the actor against the specific resource on every mutation.' },
  { label: 'Retry', detail: 'Use idempotency keys for retried non-idempotent commands.' },
  { label: 'Refresh', detail: 'Revalidate only tags or paths owned by a successful write.' },
  { label: 'Observe', detail: 'Log outcome, actor, latency, idempotency key, and conflict reason.' },
  { label: 'Race', detail: 'Test stale versions, double submits, slow networks, and recovery UX.' },
] as const satisfies readonly ShipCheck[];
