import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { OrderDetail } from '@/app/(account)/orders/[orderId]/_components/order-detail';
import { getOrderForViewer } from '@/features/orders/repository';
import { requireViewer } from '@/lib/auth/dal';

export default function OrderPage({ params }: PageProps<'/orders/[orderId]'>) {
  return (
    <main className="page-content">
      <Suspense fallback={<p className="status-message">Loading order…</p>}>
        <OrderContent params={params} />
      </Suspense>
    </main>
  );
}

async function OrderContent({ params }: Pick<PageProps<'/orders/[orderId]'>, 'params'>) {
  const viewer = await requireViewer();
  const { orderId } = await params;
  const order = await getOrderForViewer(viewer.id, orderId);
  if (!order) {
    notFound();
  }
  return <OrderDetail order={order} />;
}
