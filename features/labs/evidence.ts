import 'server-only';

import { getProductReviews, getRecommendations } from '@/features/catalog/cache';
import { applyLabScenario, readLabScenario } from '@/lib/labs/scenario';
import { getRequestContext } from '@/lib/observability/context';

export interface RenderEvidence {
  requestId: string;
  shellAt: string;
  reviewsAt?: string;
  recommendationsAt?: string;
  status: string;
  scenario: string | null;
}

export async function createRenderEvidence(): Promise<RenderEvidence> {
  const { requestId } = await getRequestContext();

  return {
    requestId,
    shellAt: new Date().toISOString(),
    status: 'shell rendered',
    scenario: await readLabScenario(),
  };
}

export async function completeReviewsEvidence(
  evidence: RenderEvidence,
  productId: string,
): Promise<RenderEvidence> {
  const scenario = await readLabScenario();
  await applyLabScenario('reviews', scenario);
  const reviews = await getProductReviews(productId);

  return {
    ...evidence,
    reviewsAt: new Date().toISOString(),
    scenario,
    status: `reviews complete (${reviews.length})`,
  };
}

export async function completeRecommendationsEvidence(
  evidence: RenderEvidence,
  productId: string,
  categoryId: string,
): Promise<RenderEvidence> {
  const scenario = await readLabScenario();
  await applyLabScenario('recommendations', scenario);
  const products = await getRecommendations(productId, categoryId);

  return {
    ...evidence,
    recommendationsAt: new Date().toISOString(),
    scenario,
    status: `recommendations complete (${products.length})`,
  };
}
