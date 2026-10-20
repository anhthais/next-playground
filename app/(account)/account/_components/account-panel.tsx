import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

export function AccountPanel({ className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      className={cn(
        'grid content-start gap-4 rounded-xl border bg-surface p-[clamp(1.25rem,3vw,2rem)] shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.04)] transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_0.8rem_1.8rem_rgb(var(--shadow)/0.08)] [&_h2]:m-0 [&_h2]:text-[clamp(1.5rem,3vw,2.25rem)] [&_h2]:tracking-[-0.045em]',
        className,
      )}
      {...props}
    />
  );
}
