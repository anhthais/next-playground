'use server';

import { and, eq } from 'drizzle-orm';
import { updateTag } from 'next/cache';
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { requireRole } from '@/lib/auth/dal';
import { catalogTag, categoryTag, productTag } from '@/lib/cache/tags';
import { db } from '@/lib/db/client';
import { categories, inventoryItems, mutationReceipts, products } from '@/lib/db/schema';
import { getRequestContext } from '@/lib/observability/context';
import { withObservedOperation } from '@/lib/observability/logger';

import { getStudioProduct } from './repository';
import type { StudioActionState } from './types';

export async function enableProductPreviewAction(formData: FormData) {
  await requireRole('admin');
  const productId = z.string().uuid().safeParse(formData.get('productId'));
  if (!productId.success) {
    redirect('/studio');
  }
  const product = await getStudioProduct(productId.data);
  if (!product) {
    redirect('/studio');
  }
  const draft = await draftMode();
  draft.enable();
  redirect(`/products/${product.slug}`);
}

const productSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2),
  description: z.string().min(8),
  priceAmount: z.coerce.number().int().min(0),
  status: z.enum(['draft', 'published', 'archived']),
  version: z.string(),
});

const inventorySchema = z.object({
  productId: z.string().uuid(),
  availableQuantity: z.coerce.number().int().min(0),
  lowStockThreshold: z.coerce.number().int().min(0),
});

export async function updateProductAction(
  _state: StudioActionState,
  formData: FormData,
): Promise<StudioActionState> {
  let admin;
  try {
    admin = await requireRole('admin');
  } catch {
    return { status: 'forbidden', message: 'Admin access required.' };
  }
  const parsed = productSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      status: 'validation-error',
      message: 'Review product details.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }
  const [current] = await db
    .select({ product: products, categorySlug: categories.slug })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.id, parsed.data.id));
  if (!current) {
    return { status: 'failure', message: 'Product not found.' };
  }
  if (current.product.updatedAt.toISOString() !== parsed.data.version) {
    return { status: 'conflict', message: 'This product changed. Reload before saving.' };
  }
  const { requestId } = await getRequestContext();
  const saved = await db.transaction(async (tx) => {
    // Repeat the version check in SQL so two valid forms cannot overwrite each other.
    const updated = await tx
      .update(products)
      .set({
        name: parsed.data.name,
        description: parsed.data.description,
        priceAmount: parsed.data.priceAmount,
        status: parsed.data.status,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(products.id, current.product.id),
          eq(products.updatedAt, new Date(parsed.data.version)),
        ),
      )
      .returning({ id: products.id });
    if (!updated.length) {
      return false;
    }
    await tx.insert(mutationReceipts).values({
      userId: admin.id,
      operation: 'studio:product-update',
      outcome: 'success',
      entityId: current.product.id,
      metadata: JSON.stringify({
        affectedEntities: [current.product.id],
        invalidatedTags: [
          productTag(current.product.id),
          categoryTag(current.categorySlug),
          catalogTag,
        ],
        requestId,
      }),
    });
    return true;
  });
  if (!saved) {
    return { status: 'conflict', message: 'This product changed. Reload before saving.' };
  }

  // Invalidate only after commit; readers must never observe data from a rolled-back write.
  updateTag(productTag(current.product.id));
  updateTag(categoryTag(current.categorySlug));
  updateTag(catalogTag);
  return withObservedOperation(
    'studio.product.updated',
    async () => ({ status: 'success' as const, message: 'Product saved.' }),
    {
      entityId: current.product.id,
      entityType: 'product',
      requestId,
      role: admin.role,
    },
  );
}

export async function updateInventoryAction(
  _state: StudioActionState,
  formData: FormData,
): Promise<StudioActionState> {
  let admin;
  try {
    admin = await requireRole('admin');
  } catch {
    return { status: 'forbidden', message: 'Admin access required.' };
  }
  const parsed = inventorySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: 'validation-error', message: 'Review inventory values.' };
  }
  const [current] = await db
    .select()
    .from(inventoryItems)
    .where(eq(inventoryItems.productId, parsed.data.productId));
  if (!current) {
    return { status: 'failure', message: 'Inventory item not found.' };
  }

  const stockState = (quantity: number, lowStockThreshold: number) => {
    if (quantity === 0) {
      return 'sold-out';
    }
    if (quantity <= lowStockThreshold) {
      return 'low-stock';
    }
    return 'in-stock';
  };
  const before = stockState(current.availableQuantity, current.lowStockThreshold);
  const after = stockState(parsed.data.availableQuantity, parsed.data.lowStockThreshold);

  // Product cards expose stock state, not the exact count, so invalidate only on state changes.
  const invalidatedTags = before === after ? [] : [productTag(parsed.data.productId)];
  const { requestId } = await getRequestContext();
  await db.transaction(async (tx) => {
    await tx
      .update(inventoryItems)
      .set({
        availableQuantity: parsed.data.availableQuantity,
        lowStockThreshold: parsed.data.lowStockThreshold,
        updatedAt: new Date(),
      })
      .where(eq(inventoryItems.productId, parsed.data.productId));
    await tx.insert(mutationReceipts).values({
      userId: admin.id,
      operation: 'studio:inventory-update',
      outcome: 'success',
      entityId: parsed.data.productId,
      metadata: JSON.stringify({
        affectedEntities: [parsed.data.productId],
        invalidatedTags,
        requestId,
      }),
    });
  });
  if (invalidatedTags.length) {
    updateTag(productTag(parsed.data.productId));
  }

  return withObservedOperation(
    'studio.inventory.updated',
    async () => ({ status: 'success' as const, message: 'Inventory saved.' }),
    {
      entityId: parsed.data.productId,
      entityType: 'product',
      requestId,
      role: admin.role,
    },
  );
}
