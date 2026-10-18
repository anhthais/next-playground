'use client';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button, LinkButton } from '@/components/ui/button';

export default function CartError({ reset }: { reset: () => void }) {
  return (
    <main className="page-content">
      <Alert
        variant="destructive"
        className="mx-auto max-w-2xl"
      >
        <AlertTitle>Your cart could not load.</AlertTitle>
        <AlertDescription className="grid gap-3">
          Try again, or continue browsing while the cart recovers.
          <div className="flex flex-wrap gap-2">
            <Button onPress={reset}>Retry cart</Button>
            <LinkButton
              href="/search"
              variant="outline"
            >
              Browse products
            </LinkButton>
          </div>
        </AlertDescription>
      </Alert>
    </main>
  );
}
