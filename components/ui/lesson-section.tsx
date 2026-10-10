import type { ReactNode } from 'react';
import { SectionLabel } from './section-label';

interface LessonSectionProps {
  children: ReactNode;
  description: string;
  heading: string;
  id: string;
  label: string;
}

export function LessonSection({ children, description, heading, id, label }: LessonSectionProps) {
  return (
    <section className="motion-reveal mt-20" aria-labelledby={id}>
      <div className="mb-8 max-w-3xl">
        <SectionLabel>{label}</SectionLabel>
        <h2 className="mt-2 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl" id={id}>
          {heading}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{description}</p>
      </div>
      {children}
    </section>
  );
}
