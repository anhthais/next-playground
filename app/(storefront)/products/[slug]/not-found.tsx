import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';

export default function ProductNotFound() {
  return (
    <main className="page-content">
      <StatePanel
        actions={
          <>
            <Link
              className={buttonVariants()}
              href="/search"
            >
              Browse the catalog
            </Link>
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href="/"
            >
              Return home
            </Link>
          </>
        }
        description="This product is unavailable or no longer published."
        size="page"
        title="Product not found."
        tone="not-found"
      />
    </main>
  );
}
