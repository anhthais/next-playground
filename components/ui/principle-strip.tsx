export interface PrincipleDefinition {
  detail: string;
  number: string;
  title: string;
}

interface PrincipleStripProps {
  description: string;
  heading: string;
  id: string;
  principles: readonly PrincipleDefinition[];
}

export function PrincipleStrip({ description, heading, id, principles }: PrincipleStripProps) {
  return (
    <section aria-labelledby={id} className="motion-reveal border-x border-y border-line">
      <div className="border-b border-line px-5 py-6 sm:px-8">
        <h2 className="text-3xl font-semibold tracking-[-0.05em]" id={id}>
          {heading}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{description}</p>
      </div>

      <div className="grid sm:grid-cols-3">
        {principles.map((principle) => (
          <article
            className="grid min-h-[150px] grid-cols-[64px_1fr] items-center gap-4 border-b border-line px-5 py-6 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:last:border-r-0"
            key={principle.number}
          >
            <span className="font-mono text-5xl font-medium leading-none tracking-[-0.08em] text-accent">
              {principle.number}
            </span>
            <div>
              <h3 className="text-sm font-semibold leading-5">{principle.title}</h3>
              <p className="mt-2 text-xs leading-5 text-faint">{principle.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
