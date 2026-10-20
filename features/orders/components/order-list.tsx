import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { Price } from '@/components/price/price';
import { StatePanel } from '@/components/state-panel/state-panel';
import { AccountListPagination } from '@/features/account/components/account-list-pagination';

import type { OrderSummary } from '../types';

export function OrderList({
  orders,
  page,
  pageSize,
  totalCount,
}: {
  orders: readonly OrderSummary[];
  page?: number;
  pageSize?: number;
  totalCount?: number;
}) {
  if (!orders.length) {
    return (
      <StatePanel
        tone="empty"
        title="No orders yet."
        description="Your purchases will appear here after checkout."
        actions={
          <Link
            className={buttonVariants({ variant: 'outline' })}
            href="/search"
          >
            Explore products
          </Link>
        }
      />
    );
  }
  return (
    <div className="grid gap-4">
      <ul className="m-0 grid list-none gap-3 p-0">
        {orders.map((order) => (
          <li
            className="status-message"
            key={order.id}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="grid gap-1">
                <Link href={`/orders/${order.id}`}>Order {order.id.slice(0, 8)}</Link>
                <time
                  className="text-xs text-muted-foreground"
                  dateTime={order.createdAt.toISOString()}
                >
                  {order.createdAt.toLocaleString()}
                </time>
              </div>
              <div className="grid justify-items-end gap-1">
                <Price
                  amount={order.totalAmount}
                  currency={order.currency}
                />
                <Link
                  className="text-xs text-muted-foreground underline underline-offset-4"
                  href={`/orders/${order.id}`}
                >
                  View details
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {page !== undefined && pageSize !== undefined && totalCount !== undefined ? (
        <AccountListPagination
          label="Order history"
          page={page}
          pageSize={pageSize}
          pathname="/orders"
          totalCount={totalCount}
        />
      ) : null}
    </div>
  );
}
