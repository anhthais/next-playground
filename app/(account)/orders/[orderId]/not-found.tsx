import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';

export default function OrderNotFound() {
  return (
    <StatePanel
      tone="not-found"
      title="Order not found."
      description="This order may have moved or belongs to another demo identity."
      actions={
        <>
          <Link
            className={buttonVariants()}
            href="/orders"
          >
            View orders
          </Link>
          <Link
            className={buttonVariants({ variant: 'outline' })}
            href="/"
          >
            Return home
          </Link>
        </>
      }
    />
  );
}
