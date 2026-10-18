import { AlertCircleIcon, CompassIcon, PackageOpenIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

interface StatePanelProps {
  tone: 'empty' | 'error' | 'not-found' | 'success';
  title: string;
  description: string;
  actions?: ReactNode;
  size?: 'page' | 'region';
}

export function StatePanel({
  tone,
  title,
  description,
  actions,
  size = 'region',
}: StatePanelProps) {
  if (tone === 'error') {
    return (
      <Alert
        variant="destructive"
        className={
          size === 'page'
            ? 'min-h-[min(32rem,62vh)] content-center justify-center p-[clamp(2rem,7vw,6rem)]'
            : undefined
        }
      >
        <AlertCircleIcon />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription className="grid gap-4">
          {description}
          {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
        </AlertDescription>
      </Alert>
    );
  }
  return (
    <Empty
      className={
        size === 'page'
          ? 'min-h-[min(32rem,62vh)] content-center justify-center border p-[clamp(2rem,7vw,6rem)]'
          : 'border'
      }
    >
      <EmptyHeader>
        <EmptyMedia variant="icon">
          {tone === 'not-found' ? <CompassIcon /> : <PackageOpenIcon />}
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {actions ? (
        <EmptyContent className="flex-row flex-wrap justify-center">{actions}</EmptyContent>
      ) : null}
    </Empty>
  );
}
