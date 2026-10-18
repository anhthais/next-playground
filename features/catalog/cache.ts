import 'server-only';

import { cacheLife, cacheTag } from 'next/cache';

import { catalogTag, categoryTag, productTag } from '@/lib/cache/tags';

import {
  getProductReviewsUncached,
  getPublishedProductBySlugUncached,
  getRecommendationsUncached,
  listFeaturedProductsUncached,
  listPublishedProductDiscoveryEntriesUncached,
  listPublishedProductSlugsUncached,
  searchProductsUncached,
} from './repository';
import type {
  CatalogPage,
  CatalogSearch,
  ProductCardModel,
  ProductDetail,
  ProductDiscoveryEntry,
  ReviewModel,
} from './types';

export async function listFeaturedProducts(): Promise<readonly ProductCardModel[]> {
  'use cache';

  cacheLife('hours');
  cacheTag(catalogTag);

  return listFeaturedProductsUncached();
}

export async function searchProducts(search: CatalogSearch): Promise<CatalogPage> {
  'use cache';

  cacheLife('minutes');
  cacheTag(catalogTag);
  if (search.category) {
    cacheTag(categoryTag(search.category));
  }

  return searchProductsUncached(search);
}

export async function getPublishedProductBySlug(slug: string): Promise<ProductDetail | null> {
  'use cache';

  cacheLife('hours');
  cacheTag(catalogTag, `product-slug:${slug}`);

  const product = await getPublishedProductBySlugUncached(slug);
  if (product) {
    cacheTag(productTag(product.id), categoryTag(product.category.slug));
  }

  return product;
}

export async function listPublishedProductSlugs(): Promise<readonly string[]> {
  'use cache';

  cacheLife('hours');
  cacheTag(catalogTag);

  return listPublishedProductSlugsUncached();
}

export async function listPublishedProductDiscoveryEntries(): Promise<
  readonly ProductDiscoveryEntry[]
> {
  'use cache';

  cacheLife('hours');
  cacheTag(catalogTag);

  return listPublishedProductDiscoveryEntriesUncached();
}

export async function getProductReviews(productId: string): Promise<readonly ReviewModel[]> {
  'use cache';

  cacheLife('minutes');
  cacheTag(productTag(productId));

  return getProductReviewsUncached(productId);
}

export async function getRecommendations(
  productId: string,
  categoryId: string,
): Promise<readonly ProductCardModel[]> {
  'use cache';

  cacheLife('minutes');
  cacheTag(productTag(productId), catalogTag);

  return getRecommendationsUncached(productId, categoryId);
}
