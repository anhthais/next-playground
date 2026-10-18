'use client';

import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';
import { Button } from '@/components/ui/button';

export default function CheckoutError({ reset }: { reset: () => void }) {
  return (
    <main className="page-content">
      <StatePanel
        actions={
          <>
            <Button
              variant="default"
              onClick={reset}
              type="button"
            >
              Retry checkout
            </Button>
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href="/cart"
            >
              Review cart
            </Link>
          </>
        }
        description="Your order has not been placed. Retry or review your cart."
        size="page"
        title="Checkout could not load."
        tone="error"
      />
    </main>
  );
}
