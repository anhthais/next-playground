'use client';

import type { ReactNode } from 'react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';

interface ActionFeedbackProps {
  status: string;
  message?: string;
  action?: ReactNode;
}

export function ActionFeedback({ status, message, action }: ActionFeedbackProps) {
  if (status === 'idle' || !message) {
    return null;
  }
  const error = !['pending', 'success'].includes(status);
  return (
    <Alert
      variant={error ? 'destructive' : 'default'}
      role={error ? 'alert' : 'status'}
    >
      {status === 'pending' ? <Spinner /> : null}
      <AlertTitle>
        {status === 'success' ? 'Complete' : status === 'pending' ? 'Working' : 'Action needed'}
      </AlertTitle>
      <AlertDescription className="flex flex-wrap items-center gap-2">
        {message}
        {action}
      </AlertDescription>
    </Alert>
  );
}
