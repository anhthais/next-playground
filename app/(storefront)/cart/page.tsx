import { Suspense } from 'react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { LinkButton } from '@/components/ui/button';
import { getCartView } from '@/features/cart/repository';
import { verifySession } from '@/lib/auth/dal';

import { CartPageSkeleton } from './_components/cart-page-skeleton';
import { CartView } from './_components/cart-view';

export default function CartPage() {
  return (
    <Suspense fallback={<CartPageSkeleton />}>
      <CartContent />
    </Suspense>
  );
}

async function CartContent() {
  const viewer = await verifySession();
  if (!viewer || viewer.role !== 'shopper') {
    return (
      <main className="page-content">
        <Alert className="mx-auto max-w-2xl">
          <AlertTitle>Choose the demo shopper to use a cart.</AlertTitle>
          <AlertDescription className="grid gap-3">
            The cart is linked to the active demo identity.
            <LinkButton href="/">Return home</LinkButton>
          </AlertDescription>
        </Alert>
      </main>
    );
  }
  const cart = await getCartView(viewer.id);
  return (
    <main className="page-content">
      <header className="grid max-w-[44rem] gap-3 [&_h1]:m-0 [&_h1]:text-[clamp(2.6rem,6vw,5rem)] [&_h1]:leading-[0.95] [&_h1]:tracking-[-0.06em] [&_p]:m-0 [&>p:last-child]:leading-relaxed [&>p:last-child]:text-muted-foreground">
        <p className="eyebrow">Workspace checkout</p>
        <h1>Your cart</h1>
        <p>Review quantities and totals before moving to secure checkout.</p>
      </header>
      <CartView initialCart={cart} />
    </main>
  );
}
