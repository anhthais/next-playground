import Link from 'next/link';
import { Suspense } from 'react';

import { buttonVariants } from '@/components/button/button-variants';

export default function CheckoutSuccess({ params }: PageProps<'/checkout/success/[orderId]'>) {
  return (
    <Suspense fallback={<main className="page-content">Confirming order…</main>}>
      <CheckoutSuccessContent params={params} />
    </Suspense>
  );
}

async function CheckoutSuccessContent({
  params,
}: Pick<PageProps<'/checkout/success/[orderId]'>, 'params'>) {
  const { orderId } = await params;
  return (
    <main className="page-content">
      <h1>Order confirmed</h1>
      <p className="status-message">Reference: {orderId}</p>
      <Link
        className={buttonVariants()}
        href={`/orders/${orderId}`}
      >
        View order details
      </Link>
      <Link href="/orders">View purchase history</Link>
    </main>
  );
}
