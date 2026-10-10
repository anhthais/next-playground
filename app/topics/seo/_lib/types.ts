export type RouteScenario = 'public-detail' | 'filtered-results' | 'private-workspace' | 'missing-resource';

export type RobotsPolicy = 'index, follow' | 'noindex, follow' | 'noindex, nofollow' | 'not-found';

export interface SearchPreviewContract {
  title: string;
  description: string;
  canonical: string | null;
  robots: RobotsPolicy;
  jsonLdEligible: boolean;
  decision: string;
}

export interface SeoScenario {
  id: RouteScenario;
  label: string;
  route: string;
  context: string;
}
