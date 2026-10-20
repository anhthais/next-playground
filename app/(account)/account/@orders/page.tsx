import Link from 'next/link';
import { Suspense } from 'react';

import { OrderList } from '@/features/orders/components/order-list';
import { listOrdersForViewer } from '@/features/orders/repository';
import { requireViewer } from '@/lib/auth/dal';

import { AccountPanel } from '../_components/account-panel';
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
  const orderPage = await listOrdersForViewer(viewer.id, 1, 3);

  return (
    <AccountPanel className="w-full">
      <div className="flex items-end justify-between gap-4 [&>div]:grid [&>div]:gap-2 [&>a]:text-sm [&>a]:font-semibold [&>a]:text-primary">
        <div>
          <p className="eyebrow">Your purchases</p>
          <h2>Recent orders</h2>
        </div>
        <Link href="/orders">View all</Link>
      </div>
      <OrderList orders={orderPage.items} />
    </AccountPanel>
  );
}
