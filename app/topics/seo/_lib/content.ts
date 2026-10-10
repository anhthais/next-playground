import type { SeoScenario } from './types';

export const principles = [
  {
    number: '01',
    title: 'Describe the route',
    detail: 'Metadata must reflect the visible resource and its stable identity.',
  },
  {
    number: '02',
    title: 'Control duplicates',
    detail: 'Canonical and robots policies encode which URL deserves discovery.',
  },
  {
    number: '03',
    title: 'Fail before signals',
    detail: 'Validate existence before publishing canonical or structured data.',
  },
] as const;

export const scenarios: readonly SeoScenario[] = [
  {
    id: 'public-detail',
    label: 'Public detail',
    route: '/guides/server-components',
    context: 'A stable, useful guide with a durable public URL.',
  },
  {
    id: 'filtered-results',
    label: 'Filtered results',
    route: '/guides?topic=rendering&sort=newest',
    context: 'Useful navigation state that should not become a competing landing page.',
  },
  {
    id: 'private-workspace',
    label: 'Private workspace',
    route: '/workspace/acme/performance',
    context: 'Personalized content protected by authentication and authorization.',
  },
  {
    id: 'missing-resource',
    label: 'Missing resource',
    route: '/guides/deleted-draft',
    context: 'A slug that does not resolve to a public resource.',
  },
];

export const shipChecks = [
  {
    label: 'Identity',
    detail: 'Build canonical URLs from a trusted origin and normalized route state, never raw request input.',
  },
  {
    label: 'Existence',
    detail: 'Validate dynamic resources before returning detail metadata, Open Graph values, or JSON-LD.',
  },
  {
    label: 'Indexing',
    detail: 'Define policies for filters, pagination, empty states, private routes, and retired resources.',
  },
  {
    label: 'Parity',
    detail: 'Keep titles, descriptions, canonical identity, JSON-LD, and visible page content consistent.',
  },
  {
    label: 'Observe',
    detail: 'Monitor coverage, crawl errors, redirects, social previews, and template regressions after release.',
  },
] as const;
