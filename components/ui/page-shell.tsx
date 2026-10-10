import type { ReactNode } from 'react';

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return <div className="mx-auto min-h-screen w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">{children}</div>;
}
