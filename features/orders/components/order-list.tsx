import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { Price } from '@/components/price/price';
import { StatePanel } from '@/components/state-panel/state-panel';

import type { OrderSummary } from '../types';

export function OrderList({ orders }: { orders: readonly OrderSummary[] }) {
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
    <ul className="grid gap-3 list-none p-0">
      {orders.map((order) => (
        <li
          className="status-message"
          key={order.id}
        >
          <Link href={`/orders/${order.id}`}>Order {order.id.slice(0, 8)}</Link>
          <Price
            amount={order.totalAmount}
            currency={order.currency}
          />
        </li>
      ))}
    </ul>
  );
}
