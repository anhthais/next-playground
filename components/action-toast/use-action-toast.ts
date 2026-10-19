'use client';

import { useEffect } from 'react';
import { toast } from 'sonner';

interface ActionToastOptions {
  id: string;
  pending: boolean;
  status?: string | null;
  message?: string;
  pendingMessage: string;
  successMessage?: string;
}

export function useActionToast({
  id,
  pending,
  status,
  message,
  pendingMessage,
  successMessage,
}: ActionToastOptions) {
  useEffect(() => {
    if (pending) {
      toast.loading(pendingMessage, { id });
      return;
    }
    if (status === 'success') {
      toast.success(successMessage ?? message ?? 'Saved.', { id });
      return;
    }
    if (status && status !== 'idle') {
      toast.error(message ?? 'The action could not be completed.', { id });
    }
  }, [id, message, pending, pendingMessage, status, successMessage]);
}
