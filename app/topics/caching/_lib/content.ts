import type { CacheLayer } from './types';

export const principles = [
  { number: '01', title: 'Name the layer', detail: 'Each cache stores a different representation.' },
  { number: '02', title: 'Define the key', detail: 'Every public input belongs in the cache contract.' },
  { number: '03', title: 'Own invalidation', detail: 'A successful write decides what becomes fresh.' },
] as const;

export const layers: readonly CacheLayer[] = [
  { id: 'request', label: 'Request memoization', owner: 'One render request' },
  { id: 'data', label: 'Data Cache', owner: 'Server data contract' },
  { id: 'route', label: 'Full Route Cache', owner: 'Server route output' },
  { id: 'router', label: 'Router Cache', owner: 'Browser navigation' },
  { id: 'http', label: 'HTTP / CDN cache', owner: 'Network response policy' },
];

export const shipChecks = [
  { label: 'Key', detail: 'Include every public response input; never share a key across users.' },
  { label: 'Freshness', detail: 'Set an explicit stale budget and measure invalidation lag.' },
  { label: 'Invalidate', detail: 'Use tags for resources and paths for rendered route contracts.' },
  { label: 'Protect', detail: 'Bypass reusable layers for personalized request-bound data.' },
  { label: 'Observe', detail: 'Track hit rate, stale rate, origin load, and stampedes.' },
] as const;
