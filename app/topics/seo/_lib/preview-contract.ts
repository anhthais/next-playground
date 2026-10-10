import type { RouteScenario, SearchPreviewContract } from './types';

const trustedOrigin = 'https://next-playground.example';

export function getSearchPreview(scenario: RouteScenario): SearchPreviewContract {
  switch (scenario) {
    case 'public-detail':
      return {
        title: 'Server Components: Production Guide',
        description: 'A practical guide to server rendering boundaries, data access, and resilient composition.',
        canonical: `${trustedOrigin}/guides/server-components`,
        robots: 'index, follow',
        jsonLdEligible: true,
        decision: 'Publish one durable detail URL as the primary search result.',
      };
    case 'filtered-results':
      return {
        title: 'Guides filtered by rendering',
        description: 'Explore guides matching the current filters without creating another indexable landing page.',
        canonical: `${trustedOrigin}/guides`,
        robots: 'noindex, follow',
        jsonLdEligible: false,
        decision: 'Keep links discoverable while consolidating ranking signals on the curated landing page.',
      };
    case 'private-workspace':
      return {
        title: 'Team performance workspace',
        description: 'A personalized dashboard available only to authenticated team members.',
        canonical: null,
        robots: 'noindex, nofollow',
        jsonLdEligible: false,
        decision: 'Authentication is the security boundary; robots directives only reinforce non-indexability.',
      };
    case 'missing-resource':
      return {
        title: 'Guide not found',
        description: 'The requested guide does not exist or is no longer public.',
        canonical: null,
        robots: 'not-found',
        jsonLdEligible: false,
        decision: 'Terminate with notFound() before emitting detail metadata or structured data.',
      };
    default: {
      const exhaustiveCheck: never = scenario;
      return exhaustiveCheck;
    }
  }
}
