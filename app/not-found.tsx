import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';

export default function NotFound() {
  return (
    <main className="page-content">
      <StatePanel
        actions={
          <>
            <Link
              className={buttonVariants()}
              href="/"
            >
              Return home
            </Link>
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href="/search"
            >
              Search products
            </Link>
          </>
        }
        description="The page may have moved. Choose a familiar destination to continue."
        size="page"
        title="This route is not in the catalog."
        tone="not-found"
      />
    </main>
  );
}
