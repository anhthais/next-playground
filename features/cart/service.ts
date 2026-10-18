import 'server-only';

import { and, eq, sql } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import { cartItems, inventoryItems, mutationReceipts, products } from '@/lib/db/schema';
import { getRequestContext } from '@/lib/observability/context';
import { withObservedOperation } from '@/lib/observability/logger';

import type { CartMutationInput, CartMutationMode } from './contracts';
import { getCartView, getOrCreateCart } from './repository';
import type { CartMutationResult } from './types';

export async function mutateCart(
  viewerId: string,
  input: CartMutationInput,
  mode: CartMutationMode,
): Promise<CartMutationResult> {
  if (mode === 'remove') {
    const cart = await getOrCreateCart(viewerId);
    const { requestId } = await getRequestContext();
    await db.transaction(async (tx) => {
      await tx.execute(sql`select id from carts where id = ${cart.id} for update`);
      await tx
        .delete(cartItems)
        .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.productId, input.productId)));
      await tx.insert(mutationReceipts).values({
        userId: viewerId,
        cartId: cart.id,
        operation: 'cart:remove',
        outcome: 'success',
        entityId: input.productId,
        metadata: JSON.stringify({
          affectedEntities: [cart.id, input.productId],
          invalidatedTags: [],
          requestId,
        }),
      });
    });
    return {
      status: 'success',
      message: 'Cart updated.',
      cart: await getCartView(viewerId),
    };
  }

  const [product] = await db
    .select({ status: products.status, available: inventoryItems.availableQuantity })
    .from(products)
    .leftJoin(inventoryItems, eq(inventoryItems.productId, products.id))
    .where(eq(products.id, input.productId));

  if (!product || product.status !== 'published') {
    return { status: 'conflict', message: 'This product is no longer available.' };
  }
  if (input.quantity > (product.available ?? 0)) {
    return { status: 'conflict', message: `Only ${product.available ?? 0} remain in stock.` };
  }

  const cart = await getOrCreateCart(viewerId);
  const { requestId } = await getRequestContext();
  const result = await db.transaction(async (tx) => {
    await tx.execute(sql`select id from carts where id = ${cart.id} for update`);
    const [line] = await tx
      .select()
      .from(cartItems)
      .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.productId, input.productId)));
    const next = mode === 'add' ? (line?.quantity ?? 0) + input.quantity : input.quantity;

    if (next > (product.available ?? 0)) {
      return { conflict: true } as const;
    }
    if (next === 0) {
      if (line) {
        await tx.delete(cartItems).where(eq(cartItems.id, line.id));
      }
    } else if (line) {
      await tx
        .update(cartItems)
        .set({ quantity: next, updatedAt: new Date() })
        .where(eq(cartItems.id, line.id));
    } else {
      await tx.insert(cartItems).values({
        cartId: cart.id,
        productId: input.productId,
        quantity: next,
      });
    }

    await tx.insert(mutationReceipts).values({
      userId: viewerId,
      cartId: cart.id,
      operation: `cart:${mode}`,
      outcome: 'success',
      entityId: input.productId,
      metadata: JSON.stringify({
        affectedEntities: [cart.id, input.productId],
        invalidatedTags: [],
        requestId,
      }),
    });

    return { conflict: false } as const;
  });

  if (result.conflict) {
    return { status: 'conflict', message: `Only ${product.available ?? 0} remain in stock.` };
  }

  return withObservedOperation(
    'cart.mutated',
    async () => ({
      status: 'success' as const,
      message: 'Cart updated.',
      cart: await getCartView(viewerId),
    }),
    {
      entityId: input.productId,
      entityType: 'product',
      outcome: mode,
      requestId,
      role: 'shopper',
    },
  );
}
