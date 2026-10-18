'use client';

import { StatePanel } from '@/components/state-panel/state-panel';
import { Button } from '@/components/ui/button';

import { QuickViewDialog } from './_components/quick-view-dialog';

export default function QuickViewError({ reset }: { reset: () => void }) {
  return (
    <QuickViewDialog label="Product quick view unavailable">
      <StatePanel
        actions={
          <Button
            variant="outline"
            onClick={reset}
            type="button"
          >
            Try again
          </Button>
        }
        description="We could not load this product preview."
        title="Quick view unavailable."
        tone="error"
      />
    </QuickViewDialog>
  );
}
