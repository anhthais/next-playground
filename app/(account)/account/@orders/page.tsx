import Link from 'next/link';
import { Suspense } from 'react';

import { OrderList } from '@/features/orders/components/order-list';
import { listOrdersForViewer } from '@/features/orders/repository';
import { requireViewer } from '@/lib/auth/dal';

import { OrdersPanelSkeleton } from './_components/orders-panel-skeleton';

export default function AccountOrdersSlot() {
  return (
    <Suspense fallback={<OrdersPanelSkeleton />}>
      <AccountOrdersContent />
    </Suspense>
  );
}

async function AccountOrdersContent() {
  const viewer = await requireViewer();
  const orders = await listOrdersForViewer(viewer.id);

  return (
    <section className="account-panel account-panel-wide">
      <div className="account-panel-heading">
        <div>
          <p className="eyebrow">Recent orders</p>
          <h2>Purchase history</h2>
        </div>
        <Link href="/orders">View all</Link>
      </div>
      <OrderList orders={orders.slice(0, 3)} />
    </section>
  );
}
