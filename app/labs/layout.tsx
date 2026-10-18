import type { ReactNode } from 'react';

export default function LabsLayout({ children }: { children: ReactNode }) {
  return <main className="page-content">{children}</main>;
}
