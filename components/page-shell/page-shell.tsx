import type { ReactNode } from 'react';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-svh w-[calc(100%-2rem)] max-w-[76rem] flex-col">
      {children}
    </div>
  );
}
