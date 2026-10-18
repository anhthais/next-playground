'use client';

import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';
import { Button } from '@/components/ui/button';

export default function StudioError({ reset }: { reset: () => void }) {
  return (
    <StatePanel
      actions={
        <>
          <Button
            variant="default"
            onClick={reset}
            type="button"
          >
            Retry Studio
          </Button>
          <Link
            className={buttonVariants({ variant: 'outline' })}
            href="/"
          >
            Return home
          </Link>
        </>
      }
      description="Try the editor again or return to the storefront."
      title="Studio could not load."
      tone="error"
    />
  );
}
