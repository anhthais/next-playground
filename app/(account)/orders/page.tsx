import { Suspense } from 'react';

import { OrderList } from '@/features/orders/components/order-list';
import { listOrdersForViewer } from '@/features/orders/repository';
import { requireViewer } from '@/lib/auth/dal';

export default function OrdersPage() {
  return (
    <main className="page-content">
      <Suspense fallback={<p className="status-message">Loading orders…</p>}>
        <OrdersContent />
      </Suspense>
    </main>
  );
}

async function OrdersContent() {
  const viewer = await requireViewer();
  return (
    <section>
      <h1>Orders</h1>
      <OrderList orders={await listOrdersForViewer(viewer.id)} />
    </section>
  );
}
