import 'server-only';

import { asc, eq } from 'drizzle-orm';
import { cacheLife, cacheTag } from 'next/cache';

import { studioImageLibraryTag } from '@/lib/cache/tags';
import { db } from '@/lib/db/client';
import { categories, inventoryItems, productImages, products } from '@/lib/db/schema';

import type { StudioCategory, StudioImage, StudioProduct } from './types';

const selection = {
  id: products.id,
  slug: products.slug,
  name: products.name,
  description: products.description,
  priceAmount: products.priceAmount,
  status: products.status,
  version: products.version,
  categorySlug: categories.slug,
  updatedAt: products.updatedAt,
  availableQuantity: inventoryItems.availableQuantity,
  lowStockThreshold: inventoryItems.lowStockThreshold,
  imagePath: productImages.path,
};
interface StudioRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceAmount: number;
  status: string;
  version: number;
  categorySlug: string;
  updatedAt: Date;
  availableQuantity: number | null;
  lowStockThreshold: number | null;
  imagePath: string | null;
}

function map(row: StudioRow): StudioProduct {
  return {
    ...row,
    status: row.status as StudioProduct['status'],
    availableQuantity: row.availableQuantity ?? 0,
    lowStockThreshold: row.lowStockThreshold ?? 0,
  };
}
export async function listStudioProducts(): Promise<readonly StudioProduct[]> {
  const rows = await db
    .select(selection)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(inventoryItems, eq(inventoryItems.productId, products.id))
    .leftJoin(productImages, eq(productImages.productId, products.id))
    .orderBy(asc(products.name));
  return rows.map(map);
}

export async function listStudioCategories(): Promise<readonly StudioCategory[]> {
  'use cache';
  cacheLife('hours');

  return db
    .select({ slug: categories.slug, name: categories.name })
    .from(categories)
    .orderBy(asc(categories.name));
}

export async function listStudioImageLibrary(): Promise<readonly StudioImage[]> {
  'use cache';
  cacheLife('hours');
  cacheTag(studioImageLibraryTag);

  const rows = await db
    .selectDistinct({ path: productImages.path, alt: productImages.alt, width: productImages.width, height: productImages.height })
    .from(productImages)
    .orderBy(asc(productImages.path));
  return [...new Map(rows.map((image) => [image.path, image])).values()];
}

export async function getStudioProduct(id: string): Promise<StudioProduct | null> {
  const [row] = await db
    .select(selection)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(inventoryItems, eq(inventoryItems.productId, products.id))
    .leftJoin(productImages, eq(productImages.productId, products.id))
    .where(eq(products.id, id));
  return row ? map(row) : null;
}
