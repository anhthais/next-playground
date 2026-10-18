import { eq } from 'drizzle-orm';

import { client, db } from '@/lib/db/client';
import {
  categories,
  inventoryItems,
  productImages,
  products,
  reviews,
  users,
} from '@/lib/db/schema';

const seededUsers = [
  { slug: 'shopper', displayName: 'Casey Shopper', role: 'shopper' },
  { slug: 'admin', displayName: 'Avery Admin', role: 'admin' },
] as const;

const seededCategories = [
  {
    slug: 'lighting',
    name: 'Lighting',
    description: 'Focused illumination for considered workspaces.',
  },
  {
    slug: 'desk-essentials',
    name: 'Desk essentials',
    description: 'Useful tools for an orderly, adaptable desk.',
  },
] as const;

const seededProducts = [
  {
    slug: 'aurora-desk-lamp',
    categorySlug: 'lighting',
    name: 'Aurora Desk Lamp',
    description: 'A balanced LED task lamp with a soft, directional glow.',
    priceAmount: 18900,
    path: '/products/aurora-desk-lamp.webp',
    alt: 'White Aurora desk lamp with brass details on a neutral background.',
    width: 1536,
    height: 1024,
    availableQuantity: 24,
  },
  {
    slug: 'axis-keyboard',
    categorySlug: 'desk-essentials',
    name: 'Axis Keyboard',
    description: 'A compact mechanical keyboard with an aluminum case.',
    priceAmount: 15900,
    path: '/products/axis-keyboard.webp',
    alt: 'Graphite Axis mechanical keyboard with cream keycaps.',
    width: 1672,
    height: 941,
    availableQuantity: 4,
  },
  {
    slug: 'orbit-monitor-arm',
    categorySlug: 'desk-essentials',
    name: 'Orbit Monitor Arm',
    description: 'An articulated arm that frees space and refines posture.',
    priceAmount: 21900,
    path: '/products/orbit-monitor-arm.webp',
    alt: 'Black Orbit monitor arm holding a slim blank monitor.',
    width: 1536,
    height: 1024,
    availableQuantity: 0,
  },
  {
    slug: 'relay-desk-shelf',
    categorySlug: 'desk-essentials',
    name: 'Relay Desk Shelf',
    description: 'A walnut shelf that creates a calm second level for tools.',
    priceAmount: 12900,
    path: '/products/relay-desk-shelf.webp',
    alt: 'Walnut Relay desk shelf with black steel supports.',
    width: 1536,
    height: 1024,
    availableQuantity: 9,
  },
  {
    slug: 'signal-task-light',
    categorySlug: 'lighting',
    name: 'Signal Task Light',
    description: 'A compact, adjustable light for precise work.',
    priceAmount: 11900,
    path: '/products/signal-task-light.webp',
    alt: 'Deep navy Signal adjustable task light.',
    width: 1536,
    height: 1024,
    availableQuantity: 3,
  },
  {
    slug: 'vector-desk-mat',
    categorySlug: 'desk-essentials',
    name: 'Vector Desk Mat',
    description: 'A charcoal felt surface that gives daily tools a home.',
    priceAmount: 6900,
    path: '/products/vector-desk-mat.webp',
    alt: 'Top-down view of a charcoal Vector felt desk mat.',
    width: 1536,
    height: 1024,
    availableQuantity: 18,
  },
  {
    slug: 'frame-laptop-stand',
    categorySlug: 'desk-essentials',
    name: 'Frame Laptop Stand',
    description: 'A lightweight aluminum stand that raises your laptop.',
    priceAmount: 8900,
    path: '/products/frame-laptop-stand.webp',
    alt: 'Silver Frame aluminum laptop stand.',
    width: 1536,
    height: 1024,
    availableQuantity: 6,
  },
  {
    slug: 'field-cable-kit',
    categorySlug: 'desk-essentials',
    name: 'Field Cable Kit',
    description: 'Braided cables and clips that keep a mobile desk ready.',
    priceAmount: 4900,
    path: '/products/field-cable-kit.webp',
    alt: 'Field cable kit with braided cables, clips, and canvas pouch.',
    width: 1536,
    height: 1024,
    availableQuantity: 12,
  },
] as const;

const seededReviews = [
  {
    productSlug: 'aurora-desk-lamp',
    rating: 5,
    body: 'Warm, even light without taking over the desk.',
  },
  {
    productSlug: 'axis-keyboard',
    rating: 4,
    body: 'Solid, quiet, and compact enough for a small workspace.',
  },
] as const;

async function seed() {
  const [shopper] = await db
    .insert(users)
    .values(seededUsers[0])
    .onConflictDoUpdate({
      target: users.slug,
      set: { displayName: seededUsers[0].displayName, role: seededUsers[0].role },
    })
    .returning();

  await db
    .insert(users)
    .values(seededUsers[1])
    .onConflictDoUpdate({
      target: users.slug,
      set: { displayName: seededUsers[1].displayName, role: seededUsers[1].role },
    });

  const categoryBySlug = new Map<string, string>();
  for (const category of seededCategories) {
    const [savedCategory] = await db
      .insert(categories)
      .values(category)
      .onConflictDoUpdate({
        target: categories.slug,
        set: { name: category.name, description: category.description },
      })
      .returning();
    categoryBySlug.set(category.slug, savedCategory.id);
  }

  for (const product of seededProducts) {
    const categoryId = categoryBySlug.get(product.categorySlug);
    if (!categoryId) {
      throw new Error(`Missing seeded category: ${product.categorySlug}`);
    }

    const [savedProduct] = await db
      .insert(products)
      .values({
        categoryId,
        slug: product.slug,
        name: product.name,
        description: product.description,
        priceAmount: product.priceAmount,
        currency: 'USD',
        status: 'published',
      })
      .onConflictDoUpdate({
        target: products.slug,
        set: {
          categoryId,
          name: product.name,
          description: product.description,
          priceAmount: product.priceAmount,
          currency: 'USD',
          status: 'published',
          updatedAt: new Date(),
        },
      })
      .returning();

    await db
      .insert(productImages)
      .values({
        productId: savedProduct.id,
        path: product.path,
        alt: product.alt,
        width: product.width,
        height: product.height,
        sortOrder: 0,
      })
      .onConflictDoUpdate({
        target: [productImages.productId, productImages.sortOrder],
        set: { path: product.path, alt: product.alt, width: product.width, height: product.height },
      });

    await db
      .insert(inventoryItems)
      .values({
        productId: savedProduct.id,
        availableQuantity: product.availableQuantity,
        reservedQuantity: 0,
        lowStockThreshold: 5,
      })
      .onConflictDoUpdate({
        target: inventoryItems.productId,
        set: {
          availableQuantity: product.availableQuantity,
          reservedQuantity: 0,
          lowStockThreshold: 5,
          updatedAt: new Date(),
        },
      });
  }

  for (const review of seededReviews) {
    const [product] = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.slug, review.productSlug));

    if (!product) {
      throw new Error(`Expected seeded product was not found: ${review.productSlug}`);
    }

    await db
      .insert(reviews)
      .values({
        productId: product.id,
        userId: shopper.id,
        rating: review.rating,
        body: review.body,
      })
      .onConflictDoUpdate({
        target: [reviews.productId, reviews.userId],
        set: { rating: review.rating, body: review.body },
      });
  }

  await client.end();
}

seed().catch(async (error: unknown) => {
  await client.end();
  console.error(error);
  process.exitCode = 1;
});
