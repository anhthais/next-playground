import 'server-only';

import { createHash } from 'node:crypto';

import { and, eq, sql } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import {
  cartItems,
  carts,
  inventoryItems,
  mutationReceipts,
  orderItems,
  orders,
  products,
} from '@/lib/db/schema';

import type { CheckoutInput, CheckoutResult } from './types';

export function fingerprintCheckout(input: CheckoutInput) {
  return createHash('sha256')
    .update(`${input.shippingName}\n${input.shippingAddress}`)
    .digest('hex');
}

function fingerprintCart(
  lines: readonly { productId: string; amount: number; quantity: number }[],
) {
  return createHash('sha256')
    .update(lines.map((line) => `${line.productId}:${line.amount}:${line.quantity}`).join('\n'))
    .digest('hex');
}

export function hashKey(key: string) {
  return createHash('sha256').update(key).digest('hex');
}

export async function checkoutCart(
  viewerId: string,
  input: CheckoutInput,
  requestId?: string,
): Promise<CheckoutResult> {
  const [cart] = await db.select().from(carts).where(eq(carts.userId, viewerId));
  if (!cart) {
    return { status: 'validation-error', message: 'Your cart is empty.' };
  }
  const keyHash = hashKey(input.idempotencyKey);
  const fingerprint = fingerprintCheckout(input);

  return db.transaction(async (tx) => {
    // Serialize checkout attempts for one cart before reading its mutable lines.
    await tx.execute(sql`select id from carts where id = ${cart.id} for update`);

    const lines = await tx
      .select({
        lineId: cartItems.id,
        productId: products.id,
        name: products.name,
        amount: products.priceAmount,
        currency: products.currency,
        quantity: cartItems.quantity,
      })
      .from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id))
      .innerJoin(inventoryItems, eq(inventoryItems.productId, products.id))
      .where(eq(cartItems.cartId, cart.id))
      .orderBy(products.id);

    const [existing] = await tx
      .select()
      .from(mutationReceipts)
      .where(
        and(
          eq(mutationReceipts.cartId, cart.id),
          eq(mutationReceipts.operation, 'checkout'),
          eq(mutationReceipts.idempotencyKeyHash, keyHash),
        ),
      );

    const cartFingerprint = fingerprintCart(lines);

    // A key is replayable only when both the checkout payload and cart snapshot match.
    if (existing && existing.entityId) {
      const metadata = JSON.parse(existing.metadata) as { cartFingerprint?: string };
      const isExactReplay =
        existing.payloadFingerprint === fingerprint &&
        (lines.length === 0 || metadata.cartFingerprint === cartFingerprint);

      return isExactReplay
        ? { status: 'success', orderId: existing.entityId }
        : {
            status: 'idempotency-conflict',
            message: 'This checkout key was already used with different details.',
          };
    }
    if (existing) {
      return { status: 'idempotency-conflict', message: 'This checkout key is incomplete.' };
    }
    if (!lines.length) {
      return { status: 'validation-error', message: 'Your cart is empty.' };
    }

    // Lock inventory in stable product order to prevent overselling and reduce deadlock risk.
    for (const line of lines) {
      const lockedInventory = await tx.execute<{ available_quantity: number }>(
        sql`select available_quantity from inventory_items where product_id = ${line.productId} for update`,
      );
      const availableQuantity = lockedInventory[0]?.available_quantity;
      if (availableQuantity === undefined || availableQuantity < line.quantity) {
        return { status: 'stock-conflict', message: `${line.name} no longer has enough stock.` };
      }

      await tx
        .update(inventoryItems)
        .set({ availableQuantity: availableQuantity - line.quantity, updatedAt: new Date() })
        .where(eq(inventoryItems.productId, line.productId));
    }

    const total = lines.reduce((sum, line) => sum + line.amount * line.quantity, 0);
    const [order] = await tx
      .insert(orders)
      .values({
        userId: viewerId,
        cartId: cart.id,
        currency: 'USD',
        totalAmount: total,
        shippingName: input.shippingName,
        shippingAddress: input.shippingAddress,
      })
      .returning();

    await tx.insert(orderItems).values(
      lines.map((line) => ({
        orderId: order.id,
        productId: line.productId,
        productName: line.name,
        unitAmount: line.amount,
        currency: line.currency,
        quantity: line.quantity,
      })),
    );

    await tx.delete(cartItems).where(eq(cartItems.cartId, cart.id));
    await tx.insert(mutationReceipts).values({
      userId: viewerId,
      cartId: cart.id,
      operation: 'checkout',
      idempotencyKeyHash: keyHash,
      payloadFingerprint: fingerprint,
      outcome: 'success',
      entityId: order.id,
      metadata: JSON.stringify({
        affectedEntities: [cart.id, order.id, ...lines.map((line) => line.productId)],
        cartFingerprint,
        invalidatedTags: [],
        requestId,
      }),
    });

    return { status: 'success', orderId: order.id };
  });
}
