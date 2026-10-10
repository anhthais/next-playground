import { SectionLabel } from './section-label';

export interface ShipCheckDefinition {
  detail: string;
  label: string;
}

interface ShipChecklistProps {
  checks: readonly ShipCheckDefinition[];
  description: string;
  heading: string;
  id: string;
}

export function ShipChecklist({ checks, description, heading, id }: ShipChecklistProps) {
  return (
    <section
      className="motion-reveal mt-5 rounded-[18px] border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,13,14,0.03)] sm:p-8"
      aria-labelledby={id}
    >
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionLabel>The ship checklist</SectionLabel>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.05em]" id={id}>
            {heading}
          </h2>
          <p className="mt-3 leading-6 text-muted">{description}</p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {checks.map((check) => (
            <li className="grid gap-2 py-4 sm:grid-cols-[100px_1fr]" key={check.label}>
              <strong className="text-sm">{check.label}</strong>
              <span className="text-sm leading-6 text-muted">{check.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
