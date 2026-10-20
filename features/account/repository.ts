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

export const accountActivityPageSize = 5;

export interface AccountActivityPage {
  items: readonly ActivityItem[];
  page: number;
  totalCount: number;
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

export async function getAccountActivityPage(
  viewerId: string,
  page = 1,
  pageSize = accountActivityPageSize,
): Promise<AccountActivityPage> {
  const where = eq(mutationReceipts.userId, viewerId);
  const [items, totalRows] = await Promise.all([
    db
      .select({
        createdAt: mutationReceipts.createdAt,
        id: mutationReceipts.id,
        operation: mutationReceipts.operation,
        outcome: mutationReceipts.outcome,
      })
      .from(mutationReceipts)
      .where(where)
      .orderBy(desc(mutationReceipts.createdAt), desc(mutationReceipts.id))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
    db.select({ value: count() }).from(mutationReceipts).where(where),
  ]);
  return { items, page, totalCount: totalRows[0]?.value ?? 0 };
}

export async function getRecentAccountActivity(viewerId: string): Promise<readonly ActivityItem[]> {
  return getAccountActivityPage(viewerId, 1, 6).then((result) => result.items);
}
