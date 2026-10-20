import 'server-only';

import { and, count, desc, eq } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import { orderItems, orders } from '@/lib/db/schema';

import type { OrderDetail, OrderSummary } from './types';

export const orderHistoryPageSize = 5;

export interface OrderHistoryPage {
  items: readonly OrderSummary[];
  page: number;
  totalCount: number;
}

export async function listOrdersForViewer(
  viewerId: string,
  page = 1,
  pageSize = orderHistoryPageSize,
): Promise<OrderHistoryPage> {
  const where = eq(orders.userId, viewerId);
  const [items, totalRows] = await Promise.all([
    db
      .select({
        id: orders.id,
        totalAmount: orders.totalAmount,
        currency: orders.currency,
        createdAt: orders.createdAt,
      })
      .from(orders)
      .where(where)
      .orderBy(desc(orders.createdAt), desc(orders.id))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
    db.select({ value: count() }).from(orders).where(where),
  ]);
  return { items, page, totalCount: totalRows[0]?.value ?? 0 };
}
export async function getOrderForViewer(
  viewerId: string,
  orderId: string,
): Promise<OrderDetail | null> {
  const [order] = await db
    .select()
    .from(orders)
    .where(and(eq(orders.id, orderId), eq(orders.userId, viewerId)));
  if (!order) {
    return null;
  }
  const items = await db
    .select({
      id: orderItems.id,
      productName: orderItems.productName,
      unitAmount: orderItems.unitAmount,
      currency: orderItems.currency,
      quantity: orderItems.quantity,
    })
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id));
  return {
    id: order.id,
    totalAmount: order.totalAmount,
    currency: order.currency,
    createdAt: order.createdAt,
    shippingName: order.shippingName,
    shippingAddress: order.shippingAddress,
    items,
  };
}
