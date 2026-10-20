import { type ReactNode, Suspense } from 'react';

import { RoutingProbe } from '@/features/labs/components/routing-probe';

export default function AccountDashboardLayout({
  activity,
  children,
  orders,
}: {
  activity: ReactNode;
  children: ReactNode;
  orders: ReactNode;
}) {
  return (
    <main className="page-content">
      <header className="page-intro">
        <p className="eyebrow">Parallel account</p>
        <h1>One dashboard, independently streamed regions.</h1>
        <p>Profile, orders, and activity authorize and resolve inside their own route slots.</p>
      </header>
      <div className="grid grid-cols-2 gap-4 max-[760px]:grid-cols-1">
        {children}
        {orders}
        {activity}
      </div>
      <Suspense fallback={null}>
        <RoutingProbe
          evidence={{
            dataPolicy: 'public-cached',
            matchedSlots: ['children', 'orders', 'activity'],
            navigationHint: 'soft-expected',
            presentation: 'parallel-account',
            preview: false,
          }}
        />
      </Suspense>
    </main>
  );
}
