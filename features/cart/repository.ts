import 'server-only';

import { and, eq } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import { cartItems, carts, inventoryItems, productImages, products } from '@/lib/db/schema';

import type { CartView } from './types';

export async function getOrCreateCart(viewerId: string) {
  const [existing] = await db.select().from(carts).where(eq(carts.userId, viewerId));
  if (existing) {
    return existing;
  }

  const [created] = await db
    .insert(carts)
    .values({ userId: viewerId })
    .onConflictDoNothing()
    .returning();
  if (created) {
    return created;
  }

  const [concurrentCart] = await db.select().from(carts).where(eq(carts.userId, viewerId));
  if (!concurrentCart) {
    throw new Error('Cart creation did not produce a cart.');
  }

  return concurrentCart;
}

export async function getCartView(viewerId: string): Promise<CartView> {
  const cart = await getOrCreateCart(viewerId);
  const lines = await db
    .select({
      id: cartItems.id,
      productId: products.id,
      slug: products.slug,
      name: products.name,
      priceAmount: products.priceAmount,
      currency: products.currency,
      quantity: cartItems.quantity,
      availableQuantity: inventoryItems.availableQuantity,
      path: productImages.path,
      alt: productImages.alt,
      width: productImages.width,
      height: productImages.height,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .leftJoin(inventoryItems, eq(inventoryItems.productId, products.id))
    .leftJoin(
      productImages,
      and(eq(productImages.productId, products.id), eq(productImages.sortOrder, 0)),
    )
    .where(eq(cartItems.cartId, cart.id));
  const mapped = lines.map((line) => ({
    ...line,
    availableQuantity: line.availableQuantity ?? 0,
    image:
      line.path && line.alt && line.width && line.height
        ? { path: line.path, alt: line.alt, width: line.width, height: line.height }
        : null,
  }));
  return {
    id: cart.id,
    lines: mapped,
    totalAmount: mapped.reduce((sum, line) => sum + line.priceAmount * line.quantity, 0),
    currency: 'USD',
  };
}
