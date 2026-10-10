import type { PlannerRegion, ShipCheck, StreamingPrinciple } from './types';

export const principles = [
  {
    number: '01',
    title: 'Send a stable shell',
    detail: 'Keep navigation and page structure useful before slow work resolves.',
  },
  {
    number: '02',
    title: 'Draw meaningful boundaries',
    detail: 'Stream independently slow regions that users can safely defer.',
  },
  {
    number: '03',
    title: 'Isolate failure',
    detail: 'Let one failed region recover without taking the useful shell down.',
  },
] as const satisfies readonly StreamingPrinciple[];

export const plannerRegions = [
  {
    id: 'navigation',
    label: 'Navigation',
    duration: 80,
    description: 'The stable route shell users need to orient and move through the app.',
  },
  {
    id: 'primary',
    label: 'Primary content',
    duration: 420,
    description: 'The task-critical summary that makes this page useful.',
  },
  {
    id: 'activity',
    label: 'Activity',
    duration: 900,
    description: 'A valuable but deferrable feed that can reveal after the shell.',
  },
] as const satisfies readonly PlannerRegion[];

export const shipChecks = [
  {
    label: 'Reserve',
    detail: 'Match fallback geometry to the final region so streaming does not cause layout shift.',
  },
  {
    label: 'Describe',
    detail: 'Give loading, error, and recovery states accessible text; color must not carry state alone.',
  },
  {
    label: 'Isolate',
    detail: 'Localize failures to the smallest recoverable boundary and preserve the stable shell.',
  },
  {
    label: 'Observe',
    detail: 'Trace route and boundary timings to confirm the intended reveal order in production.',
  },
  {
    label: 'Check runtime',
    detail: 'Verify every server dependency is compatible with the runtime that will execute it.',
  },
  {
    label: 'Throttle',
    detail: 'Review the route on a slow network and confirm the first useful shell arrives early.',
  },
] as const satisfies readonly ShipCheck[];
