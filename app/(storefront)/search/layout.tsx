import type { ReactNode } from 'react';

export default function SearchLayout({
  children,
  quickView,
}: {
  children: ReactNode;
  quickView: ReactNode;
}) {
  return (
    <>
      {children}
      {quickView}
    </>
  );
}
