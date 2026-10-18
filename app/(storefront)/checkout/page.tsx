import { randomUUID } from 'node:crypto';

import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { getCartView } from '@/features/cart/repository';
import { CheckoutForm } from '@/features/checkout/components/checkout-form';
import { CheckoutSummary } from '@/features/checkout/components/checkout-summary';
import { verifySession } from '@/lib/auth/dal';

import { CheckoutPageSkeleton } from './_components/checkout-page-skeleton';

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="page-content">
          <CheckoutPageSkeleton />
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}

async function CheckoutContent() {
  const viewer = await verifySession();
  if (!viewer || viewer.role !== 'shopper') {
    redirect('/cart');
  }
  const cart = await getCartView(viewer.id);
  if (!cart.lines.length) {
    redirect('/cart');
  }
  return (
    <main className="page-content">
      <h1>Checkout</h1>
      <CheckoutSummary cart={cart} />
      <CheckoutForm idempotencyKey={randomUUID()} />
    </main>
  );
}
