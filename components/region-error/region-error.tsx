'use client';

import { catchError, type ErrorInfo } from 'next/error';

import { StatePanel } from '@/components/state-panel/state-panel';
import { Button } from '@/components/ui/button';

function RegionFallback({ title }: { title: string }, { retry }: ErrorInfo) {
  return (
    <StatePanel
      actions={
        <Button
          variant="outline"
          onClick={retry}
          type="button"
        >
          Try again
        </Button>
      }
      description="This section could not load. Other parts of the page are still available."
      title={`${title} could not load.`}
      tone="error"
    />
  );
}

export const RegionError = catchError(RegionFallback);
