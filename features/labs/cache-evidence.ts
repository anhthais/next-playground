import 'server-only';

import { eq } from 'drizzle-orm';

import { getPublishedProductBySlug } from '@/features/catalog/cache';
import { db } from '@/lib/db/client';
import { products } from '@/lib/db/schema';

export interface ProductStamp {
  id: string;
  updatedAt: Date;
}

export async function compareProductFreshness(
  productId: string,
): Promise<{ cached: ProductStamp | null; database: ProductStamp | null }> {
  const [database] = await db
    .select({ id: products.id, updatedAt: products.updatedAt, slug: products.slug })
    .from(products)
    .where(eq(products.id, productId));
  if (!database) {
    return { cached: null, database: null };
  }
  const cachedProduct = await getPublishedProductBySlug(database.slug);
  return {
    cached: cachedProduct ? { id: cachedProduct.id, updatedAt: cachedProduct.updatedAt } : null,
    database: { id: database.id, updatedAt: database.updatedAt },
  };
}
