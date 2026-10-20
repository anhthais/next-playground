'use client';

import { XIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';

import { QUICK_VIEW_EVENT } from '@/components/site-header/navigation-state';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTitle } from '@/components/ui/dialog';

export function QuickViewDialog({ children, label }: { children: ReactNode; label: string }) {
  const router = useRouter();
  const close = () => (window.history.length > 1 ? router.back() : router.replace('/search'));

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(QUICK_VIEW_EVENT, { detail: true }));
    return () => {
      window.dispatchEvent(new CustomEvent(QUICK_VIEW_EVENT, { detail: false }));
    };
  }, []);

  return (
    <Dialog
      isOpen
      onOpenChange={(open) => {
        if (!open) {
          close();
        }
      }}
      className="max-h-[calc(100dvh-10rem)] min-h-[min(42rem,calc(100dvh-10rem))] max-w-[calc(100vw-10rem)] overflow-y-auto bg-popover/95 p-4 backdrop-blur-xl max-[760px]:min-h-0"
      showCloseButton={false}
    >
      <DialogTitle className="sr-only">{label}</DialogTitle>
      <Button
        aria-label="Close quick view"
        className="absolute right-3 top-3"
        onPress={close}
        size="icon"
        variant="ghost"
      >
        <XIcon />
      </Button>
      {children}
    </Dialog>
  );
}
