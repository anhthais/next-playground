'use client';

import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';
import { Button } from '@/components/ui/button';

export default function SearchError({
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
              href="/"
            >
              Return home
            </Link>
          </>
        }
        description="Try again to request a fresh catalog result."
        size="page"
        title="Search is temporarily unavailable."
        tone="error"
      />
    </main>
  );
}
