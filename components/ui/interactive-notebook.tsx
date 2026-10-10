import type { ReactNode } from 'react';
import { SectionLabel } from './section-label';

interface InteractiveNotebookProps {
  children: ReactNode;
  description: string;
  heading: string;
  id: string;
  label: string;
}

export function InteractiveNotebook({ children, description, heading, id, label }: InteractiveNotebookProps) {
  return (
    <section
      aria-labelledby={id}
      className="motion-reveal mt-5 min-w-0 overflow-hidden rounded-[18px] border border-workbench-line bg-workbench p-6 text-workbench-ink shadow-[0_1px_2px_rgba(11,13,14,0.08)] sm:p-8"
    >
      <div className="mb-8 max-w-2xl">
        <SectionLabel>{label}</SectionLabel>
        <h3 className="mt-2 text-3xl font-semibold tracking-[-0.05em]" id={id}>
          {heading}
        </h3>
        <p className="mt-3 leading-6 text-workbench-muted">{description}</p>
      </div>
      {children}
    </section>
  );
}
