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
  { slug: 'shopper-jordan', displayName: 'Jordan Shopper', role: 'shopper' },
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
  {
    slug: 'halo-task-light',
    categorySlug: 'lighting',
    name: 'Halo Task Light',
    description: 'A focused task light with a softly diffused glow.',
    priceAmount: 9900,
    path: '/products/signal-task-light.webp',
    alt: 'Deep navy adjustable task light.',
    width: 1536,
    height: 1024,
    availableQuantity: 11,
  },
  {
    slug: 'arc-work-lamp',
    categorySlug: 'lighting',
    name: 'Arc Work Lamp',
    description: 'A sculptural lamp that brings even light to focused work.',
    priceAmount: 13900,
    path: '/products/aurora-desk-lamp.webp',
    alt: 'White desk lamp with brass details.',
    width: 1536,
    height: 1024,
    availableQuantity: 7,
  },
  {
    slug: 'beam-clamp-light',
    categorySlug: 'lighting',
    name: 'Beam Clamp Light',
    description: 'A compact adjustable light for shelves and narrow desks.',
    priceAmount: 7900,
    path: '/products/signal-task-light.webp',
    alt: 'Deep navy adjustable task light.',
    width: 1536,
    height: 1024,
    availableQuantity: 15,
  },
  {
    slug: 'ridge-desk-shelf',
    categorySlug: 'desk-essentials',
    name: 'Ridge Desk Shelf',
    description: 'A warm wood shelf that adds a second level to your desk.',
    priceAmount: 10900,
    path: '/products/relay-desk-shelf.webp',
    alt: 'Walnut desk shelf with black steel supports.',
    width: 1536,
    height: 1024,
    availableQuantity: 8,
  },
  {
    slug: 'grid-desk-organizer',
    categorySlug: 'desk-essentials',
    name: 'Grid Desk Organizer',
    description: 'A practical kit for keeping small desk essentials in order.',
    priceAmount: 3900,
    path: '/products/field-cable-kit.webp',
    alt: 'Braided cables, clips, and a canvas pouch.',
    width: 1536,
    height: 1024,
    availableQuantity: 20,
  },
  {
    slug: 'stone-felt-desk-pad',
    categorySlug: 'desk-essentials',
    name: 'Stone Felt Desk Pad',
    description: 'A soft charcoal surface that protects and organizes your workspace.',
    priceAmount: 5900,
    path: '/products/vector-desk-mat.webp',
    alt: 'Charcoal felt desk mat viewed from above.',
    width: 1536,
    height: 1024,
    availableQuantity: 17,
  },
  {
    slug: 'lift-laptop-riser',
    categorySlug: 'desk-essentials',
    name: 'Lift Laptop Riser',
    description: 'A lightweight riser that lifts your screen to a comfortable height.',
    priceAmount: 6900,
    path: '/products/frame-laptop-stand.webp',
    alt: 'Silver aluminum laptop stand.',
    width: 1536,
    height: 1024,
    availableQuantity: 10,
  },
  {
    slug: 'channel-usb-hub',
    categorySlug: 'desk-essentials',
    name: 'Channel USB Hub',
    description: 'A compact cable kit for keeping everyday connections close at hand.',
    priceAmount: 2900,
    path: '/products/field-cable-kit.webp',
    alt: 'Braided cables, clips, and a canvas pouch.',
    width: 1536,
    height: 1024,
    availableQuantity: 22,
  },
  {
    slug: 'loop-cable-clips',
    categorySlug: 'desk-essentials',
    name: 'Loop Cable Clips',
    description: 'Simple cable helpers that keep charging leads within reach.',
    priceAmount: 1200,
    path: '/products/field-cable-kit.webp',
    alt: 'Braided cables, clips, and a canvas pouch.',
    width: 1536,
    height: 1024,
    availableQuantity: 30,
  },
  {
    slug: 'axis-keyboard-wrist-rest',
    categorySlug: 'desk-essentials',
    name: 'Axis Keyboard Wrist Rest',
    description: 'A compact typing companion designed for a low-profile keyboard setup.',
    priceAmount: 3400,
    path: '/products/axis-keyboard.webp',
    alt: 'Graphite mechanical keyboard with cream keycaps.',
    width: 1672,
    height: 941,
    availableQuantity: 13,
  },
  {
    slug: 'orbit-monitor-riser',
    categorySlug: 'desk-essentials',
    name: 'Orbit Monitor Riser',
    description: 'A space-saving monitor support for a more open desktop.',
    priceAmount: 14900,
    path: '/products/orbit-monitor-arm.webp',
    alt: 'Black articulated monitor arm holding a slim monitor.',
    width: 1536,
    height: 1024,
    availableQuantity: 5,
  },
  {
    slug: 'field-travel-cable-pouch',
    categorySlug: 'desk-essentials',
    name: 'Field Travel Cable Pouch',
    description: 'A tidy travel-ready set for the cables you use every day.',
    priceAmount: 2400,
    path: '/products/field-cable-kit.webp',
    alt: 'Braided cables, clips, and a canvas pouch.',
    width: 1536,
    height: 1024,
    availableQuantity: 19,
  },
  {
    slug: 'vector-compact-desk-mat',
    categorySlug: 'desk-essentials',
    name: 'Vector Compact Desk Mat',
    description: 'A smaller felt workspace surface for compact desks.',
    priceAmount: 4500,
    path: '/products/vector-desk-mat.webp',
    alt: 'Charcoal felt desk mat viewed from above.',
    width: 1536,
    height: 1024,
    availableQuantity: 14,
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

  await db
    .insert(users)
    .values(seededUsers[2])
    .onConflictDoUpdate({
      target: users.slug,
      set: { displayName: seededUsers[2].displayName, role: seededUsers[2].role },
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
