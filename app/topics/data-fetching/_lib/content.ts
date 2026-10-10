import type { FetchPrinciple, FetchStrategy, ShipCheck } from './types';

export const principles = [
  {
    number: '01',
    title: 'Fetch on the server',
    detail: 'Keep secrets and latency close to the data source',
  },
  {
    number: '02',
    title: 'Design the cache',
    detail: 'Freshness is a product decision, not an accident',
  },
  {
    number: '03',
    title: 'Stream the wait',
    detail: 'Let fast UI become usable before slow data arrives',
  },
] as const satisfies readonly FetchPrinciple[];

export const strategies = [
  {
    id: 'parallel',
    label: 'Parallel',
    summary: 'Start independent requests together and wait once.',
    timeline: [
      'Start profile + recommendations',
      'Both requests use the same network window',
      'Render when the slower dependency resolves',
    ],
    code: `const [profile, recommendations] = await Promise.all([
  getProfile(),
  getRecommendations(),
]);`,
    useWhen: 'Use when requests do not depend on each other.',
  },
  {
    id: 'sequential',
    label: 'Sequential',
    summary: 'Wait for a dependency only when the next request needs it.',
    timeline: ['Start the team request', 'Use team.id to build the projects request', 'Render the dependent result'],
    code: `const team = await getTeam();
const projects = await getProjects(team.id);`,
    useWhen: 'Use only when the data dependency is real.',
  },
  {
    id: 'streaming',
    label: 'Streaming',
    summary: 'Send the shell now and reveal slow regions independently.',
    timeline: [
      'Render navigation and page chrome',
      'Show a stable Suspense fallback',
      'Stream the resolved data into its boundary',
    ],
    code: `return (
  <Suspense fallback={<ResultsSkeleton />}>
    <Results />
  </Suspense>
);`,
    useWhen: 'Use when a slow region should not block the whole route.',
  },
] as const satisfies readonly FetchStrategy[];

export const shipChecks = [
  {
    label: 'Trace',
    detail: 'Confirm independent requests start together and identify every waterfall.',
  },
  {
    label: 'Cache',
    detail: 'Choose a freshness policy for each resource and document invalidation ownership.',
  },
  {
    label: 'Stream',
    detail: 'Place Suspense boundaries around slow, non-critical regions with useful fallbacks.',
  },
  {
    label: 'Protect',
    detail: 'Keep credentials server-only, validate inputs, and handle error and empty states.',
  },
] as const satisfies readonly ShipCheck[];
