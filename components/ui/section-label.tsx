import type { ReactNode } from 'react';

interface SectionLabelProps {
  children: ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-faint">{children}</p>;
}
