'use client';

import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';
import { Button } from '@/components/ui/button';

export default function ProductError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
              Try again
            </Button>
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href="/search"
            >
              Search products
            </Link>
          </>
        }
        description="We could not load this product. Try again or explore the catalog."
        size="page"
        title="Product unavailable."
        tone="error"
      />
    </main>
  );
}
