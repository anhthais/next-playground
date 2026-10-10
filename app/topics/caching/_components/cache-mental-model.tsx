import { CodeExample } from '@/components/ui/code-example';
import { SectionLabel } from '@/components/ui/section-label';
import { layers } from '../_lib/content';

export function CacheMentalModel() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <article className="rounded-[20px] border border-line bg-surface p-6">
        <SectionLabel>Resource contract</SectionLabel>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">Cache public data by its freshness promise.</h3>
        <CodeExample
          code={`const catalog = await fetch('https://api.example.com/catalog', {\n  next: { revalidate: 300, tags: ['catalog'] },\n});\n\n// after a successful catalog mutation\nrevalidateTag('catalog');`}
          explanation="The tag names the data resource. The mutation that changes that resource owns invalidating it."
          filename="app/catalog/data.ts"
          language="tsx"
          tone="recommended"
        />
      </article>
      <article className="rounded-[20px] border border-line bg-surface p-6">
        <SectionLabel>Private boundary</SectionLabel>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">Personalized is not public cacheable.</h3>
        <CodeExample
          code={`await fetch('https://api.example.com/me', {\n  cache: 'no-store',\n});`}
          explanation="Request-bound user data must not reuse a public response contract."
          filename="app/account/data.ts"
          language="tsx"
          tone="avoid"
        />
      </article>
      <article className="rounded-[20px] border border-line bg-surface p-6 lg:col-span-2">
        <SectionLabel>Five layers</SectionLabel>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {layers.map((layer) => (
            <div className="border-l-2 border-accent pl-3" key={layer.id}>
              <strong className="text-sm">{layer.label}</strong>
              <p className="mt-1 text-xs leading-5 text-muted">{layer.owner}</p>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
