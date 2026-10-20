import { Suspense } from 'react';

import { parseAccountPage } from '@/features/account/pagination';
import { OrderList } from '@/features/orders/components/order-list';
import { listOrdersForViewer,orderHistoryPageSize } from '@/features/orders/repository';
import { requireViewer } from '@/lib/auth/dal';

import { OrdersPageSkeleton } from './_components/orders-page-skeleton';

export default function OrdersPage({ searchParams }: PageProps<'/orders'>) {
  return (
    <main className="page-content">
      <Suspense fallback={<OrdersPageSkeleton />}>
        <OrdersContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function OrdersContent({ searchParams }: Pick<PageProps<'/orders'>, 'searchParams'>) {
  const viewer = await requireViewer();
  const params = await searchParams;
  const requestedPage = parseAccountPage(params.page);
  const result = await listOrdersForViewer(viewer.id, requestedPage, orderHistoryPageSize);
  const totalPages = Math.max(1, Math.ceil(result.totalCount / orderHistoryPageSize));
  const page = Math.min(requestedPage, totalPages);
  const orderPage =
    page === requestedPage
      ? result
      : await listOrdersForViewer(viewer.id, page, orderHistoryPageSize);

  return (
    <section>
      <p className="eyebrow">Purchase history</p>
      <h1>Orders</h1>
      <OrderList
        orders={orderPage.items}
        page={page}
        pageSize={orderHistoryPageSize}
        totalCount={orderPage.totalCount}
      />
    </section>
  );
}
