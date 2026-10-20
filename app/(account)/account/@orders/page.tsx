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
    <section className="grid content-start gap-4 rounded-xl border bg-surface p-[clamp(1.25rem,3vw,2rem)] shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.04)] transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_0.8rem_1.8rem_rgb(var(--shadow)/0.08)] [&_h2]:m-0 [&_h2]:text-[clamp(1.5rem,3vw,2.25rem)] [&_h2]:tracking-[-0.045em] col-span-full row-start-2 max-[760px]:col-auto max-[760px]:row-auto">
      <div className="flex items-end justify-between gap-4 [&>div]:grid [&>div]:gap-2 [&>a]:text-sm [&>a]:font-semibold [&>a]:text-primary">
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
