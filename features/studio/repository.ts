import 'server-only';

import { asc, eq } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import { categories, inventoryItems, products } from '@/lib/db/schema';

import type { StudioProduct } from './types';

const selection = {
  id: products.id,
  slug: products.slug,
  name: products.name,
  description: products.description,
  priceAmount: products.priceAmount,
  status: products.status,
  categorySlug: categories.slug,
  updatedAt: products.updatedAt,
  availableQuantity: inventoryItems.availableQuantity,
  lowStockThreshold: inventoryItems.lowStockThreshold,
};
interface StudioRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceAmount: number;
  status: string;
  categorySlug: string;
  updatedAt: Date;
  availableQuantity: number | null;
  lowStockThreshold: number | null;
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
    .orderBy(asc(products.name));
  return rows.map(map);
}
export async function getStudioProduct(id: string): Promise<StudioProduct | null> {
  const [row] = await db
    .select(selection)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(inventoryItems, eq(inventoryItems.productId, products.id))
    .where(eq(products.id, id));
  return row ? map(row) : null;
}
