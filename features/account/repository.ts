import 'server-only';

import { count, desc, eq } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import { mutationReceipts, orders, users } from '@/lib/db/schema';

export interface AccountOverview {
  displayName: string;
  orderCount: number;
  role: string;
  slug: string;
}

export interface ActivityItem {
  createdAt: Date;
  id: string;
  operation: string;
  outcome: string;
}

export async function getAccountOverview(viewerId: string): Promise<AccountOverview> {
  const [viewer] = await db
    .select({
      displayName: users.displayName,
      role: users.role,
      slug: users.slug,
    })
    .from(users)
    .where(eq(users.id, viewerId));
  const [orderTotal] = await db
    .select({ value: count() })
    .from(orders)
    .where(eq(orders.userId, viewerId));

  if (!viewer) {
    throw new Error('Authenticated account no longer exists.');
  }

  return {
    ...viewer,
    orderCount: orderTotal?.value ?? 0,
  };
}

export async function getAccountActivity(viewerId: string): Promise<readonly ActivityItem[]> {
  return db
    .select({
      createdAt: mutationReceipts.createdAt,
      id: mutationReceipts.id,
      operation: mutationReceipts.operation,
      outcome: mutationReceipts.outcome,
    })
    .from(mutationReceipts)
    .where(eq(mutationReceipts.userId, viewerId))
    .orderBy(desc(mutationReceipts.createdAt))
    .limit(6);
}
