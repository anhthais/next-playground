import type { MetadataRoute } from 'next';

import { listPublishedProductDiscoveryEntries } from '@/features/catalog/cache';
import { serverEnv } from '@/lib/env/server';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await listPublishedProductDiscoveryEntries();
  const categories = new Map<string, Date>();

  for (const product of products) {
    const current = categories.get(product.categorySlug);
    if (!current || product.updatedAt > current) {
      categories.set(product.categorySlug, product.updatedAt);
    }
  }

  return [
    {
      changeFrequency: 'weekly',
      priority: 1,
      url: new URL('/', serverEnv.APP_URL).toString(),
    },
    {
      changeFrequency: 'daily',
      priority: 0.8,
      url: new URL('/search', serverEnv.APP_URL).toString(),
    },
    ...products.map((product) => ({
      changeFrequency: 'weekly' as const,
      lastModified: product.updatedAt,
      priority: 0.7,
      url: new URL(`/products/${product.slug}`, serverEnv.APP_URL).toString(),
    })),
    ...Array.from(categories, ([slug, lastModified]) => ({
      changeFrequency: 'weekly' as const,
      lastModified,
      priority: 0.6,
      url: new URL(`/search?category=${encodeURIComponent(slug)}`, serverEnv.APP_URL).toString(),
    })),
  ];
}
