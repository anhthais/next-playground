'use server';

import { randomUUID } from 'node:crypto';
import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { and, eq } from 'drizzle-orm';
import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { requireRole } from '@/lib/auth/dal';
import { catalogTag, categoryTag, productTag, studioImageLibraryTag } from '@/lib/cache/tags';
import { db } from '@/lib/db/client';
import {
  categories,
  inventoryItems,
  mutationReceipts,
  productImages,
  products,
} from '@/lib/db/schema';
import { getRequestContext } from '@/lib/observability/context';
import { withObservedOperation } from '@/lib/observability/logger';

import type { StudioActionState } from './types';

const createProductSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().min(8).max(1000),
  categorySlug: z.string().min(1),
  priceAmount: z.coerce.number().int().min(0),
  status: z.enum(['draft', 'published', 'archived']),
  availableQuantity: z.coerce.number().int().min(0),
  imageSource: z.enum(['library', 'upload']),
  libraryImagePath: z.string().optional(),
  imageAlt: z.string().trim().min(3).max(300),
  imageWidth: z.coerce.number().int().min(1).max(12000),
  imageHeight: z.coerce.number().int().min(1).max(12000),
});

const productSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2),
  description: z.string().min(8),
  priceAmount: z.coerce.number().int().min(0),
  status: z.enum(['draft', 'published', 'archived']),
  version: z.coerce.number().int().positive(),
});

const inventorySchema = z.object({
  productId: z.string().uuid(),
  availableQuantity: z.coerce.number().int().min(0),
  lowStockThreshold: z.coerce.number().int().min(0),
});

export async function createProductAction(
  _state: StudioActionState,
  formData: FormData,
): Promise<StudioActionState> {
  let admin;
  try {
    admin = await requireRole('admin');
  } catch {
    return { status: 'forbidden', message: 'Admin access required.' };
  }

  const formValues = Object.fromEntries(formData);
  delete formValues.imageFile;
  const parsed = createProductSchema.safeParse(formValues);
  if (!parsed.success) {
    return {
      status: 'validation-error',
      message: 'Review product details.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const [category] = await db
    .select({ id: categories.id, slug: categories.slug })
    .from(categories)
    .where(eq(categories.slug, parsed.data.categorySlug));
  if (!category) {
    return {
      status: 'validation-error',
      message: 'Choose an available category.',
      fieldErrors: { categorySlug: ['Choose an available category.'] },
    };
  }

  const imageFile = formData.get('imageFile');
  let bytes: Buffer;
  let extension: string;
  let imageWidth = parsed.data.imageWidth;
  let imageHeight = parsed.data.imageHeight;
  if (parsed.data.imageSource === 'library') {
    const libraryPath = parsed.data.libraryImagePath;
    if (!libraryPath || !/^\/products\/[a-z0-9][a-z0-9-]*\.(?:webp|png|jpe?g)$/i.test(libraryPath)) {
      return { status: 'validation-error', message: 'Choose an available product image.', fieldErrors: { libraryImagePath: ['Choose an available product image.'] } };
    }
    const [image] = await db.select({ path: productImages.path, width: productImages.width, height: productImages.height }).from(productImages).where(eq(productImages.path, libraryPath)).limit(1);
    if (!image) {
      return { status: 'validation-error', message: 'Choose an available product image.', fieldErrors: { libraryImagePath: ['Choose an available product image.'] } };
    }
    imageWidth = image.width;
    imageHeight = image.height;
    const sourcePath = join(process.cwd(), 'public', libraryPath.slice(1));
    extension = libraryPath.split('.').at(-1)!.toLowerCase();
    try {
      bytes = await readFile(sourcePath);
    } catch {
      return { status: 'failure', message: 'The selected library image could not be read.' };
    }
  } else {
    if (!(imageFile instanceof File) || imageFile.size < 1 || imageFile.size > 5 * 1024 * 1024) {
      return { status: 'validation-error', message: 'Choose an image under 5 MB.', fieldErrors: { imageFile: ['Choose an image under 5 MB.'] } };
    }
    const types: Record<string, string> = { 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg' };
    extension = types[imageFile.type] ?? '';
    bytes = Buffer.from(await imageFile.arrayBuffer());
    const validSignature = (extension === 'png' && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])))
      || (extension === 'jpg' && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)
      || (extension === 'webp' && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP');
    if (!validSignature) {
      return { status: 'validation-error', message: 'Choose a valid PNG, JPEG, or WebP image.', fieldErrors: { imageFile: ['Choose a valid PNG, JPEG, or WebP image.'] } };
    }
  }

  const { requestId } = await getRequestContext();
  const filename = `${parsed.data.slug}-${randomUUID()}.${extension}`;
  const destination = join(process.cwd(), 'public', 'products', filename);
  const imagePath = `/products/${filename}`;
  await mkdir(join(process.cwd(), 'public', 'products'), { recursive: true });
  await writeFile(destination, bytes, { flag: 'wx' });

  let productId: string;
  try {
    productId = await db.transaction(async (tx) => {
      const [created] = await tx
        .insert(products)
        .values({
          categoryId: category.id,
          slug: parsed.data.slug,
          name: parsed.data.name,
          description: parsed.data.description,
          priceAmount: parsed.data.priceAmount,
          currency: 'USD',
          status: parsed.data.status,
        })
        .returning({ id: products.id });

      await tx.insert(productImages).values({
        productId: created.id,
        path: imagePath,
        alt: parsed.data.imageAlt,
        width: imageWidth,
        height: imageHeight,
        sortOrder: 0,
      });
      await tx.insert(inventoryItems).values({
        productId: created.id,
        availableQuantity: parsed.data.availableQuantity,
        reservedQuantity: 0,
        lowStockThreshold: 5,
      });
      await tx.insert(mutationReceipts).values({
        userId: admin.id,
        operation: 'studio:product-create',
        outcome: 'success',
        entityId: created.id,
        metadata: JSON.stringify({
          affectedEntities: [created.id],
          invalidatedTags: [productTag(created.id), categoryTag(category.slug), catalogTag],
          requestId,
        }),
      });

      return created.id;
    });
  } catch (error) {
    await unlink(destination).catch(() => undefined);
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
      return {
        status: 'conflict',
        message: 'A product with this slug already exists.',
        fieldErrors: { slug: ['Choose a unique slug.'] },
      };
    }
    throw error;
  }

  updateTag(productTag(productId));
  updateTag(categoryTag(category.slug));
  updateTag(catalogTag);
  updateTag(studioImageLibraryTag);

  await withObservedOperation(
    'studio.product.created',
    async () => ({ status: 'success' as const, message: 'Product created.' }),
    {
      entityId: productId,
      entityType: 'product',
      requestId,
      role: admin.role,
    },
  );
  redirect(`/studio/products/${productId}`);
}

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
  if (current.product.version !== parsed.data.version) {
    return {
      status: 'conflict',
      message:
        'This product changed after the form loaded. Reload the editor and reapply your changes.',
    };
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
        version: parsed.data.version + 1,
        updatedAt: new Date(),
      })
      .where(and(eq(products.id, current.product.id), eq(products.version, parsed.data.version)))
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
    return {
      status: 'conflict',
      message:
        'This product changed after the form loaded. Reload the editor and reapply your changes.',
    };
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
