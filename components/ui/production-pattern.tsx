import { CodeExample } from './code-example';
import { SectionLabel } from './section-label';

interface ProductionPatternProps {
  code?: string;
  decision: string;
  description: string;
  filename?: string;
  label: string;
  title: string;
  tone?: 'recommended' | 'avoid' | 'neutral';
}

export function ProductionPattern({
  code,
  decision,
  description,
  filename,
  label,
  title,
  tone = 'neutral',
}: ProductionPatternProps) {
  return (
    <article className="motion-reveal min-w-0 rounded-[20px] border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(11,13,14,0.03)] sm:p-6">
      <SectionLabel>{label}</SectionLabel>
      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">{title}</h3>
      <p className="mt-3 leading-6 text-muted">{description}</p>
      {code && filename ? (
        <div className="mt-5">
          <CodeExample code={code} explanation={decision} filename={filename} language="tsx" tone={tone} />
        </div>
      ) : (
        <p className="mt-5 border-l-2 border-accent pl-4 font-mono text-[11px] leading-5 text-muted">{decision}</p>
      )}
    </article>
  );
}
