import { CodeExample } from '@/components/ui/code-example';
import { SectionLabel } from '@/components/ui/section-label';

const sampleCode = `export default async function Page({ searchParams }) {
  const params = normalizeSearchParams(await searchParams);
  const results = searchArticles(await getArticles(), params);

  return <Results params={params} results={results} />;
}`;

export function SearchMentalModel() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <article className="rounded-[20px] border border-line bg-surface p-6">
        <SectionLabel>Server route contract</SectionLabel>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">Parse before you query.</h3>
        <CodeExample
          code={sampleCode}
          explanation="The URL is untrusted input. Normalize it at the server boundary, then generate ordinary links from the same contract."
          filename="app/topics/search-pagination/page.tsx"
          language="tsx"
          tone="recommended"
        />
      </article>
      <article className="rounded-[20px] border border-line bg-surface p-6">
        <SectionLabel>Ownership rule</SectionLabel>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em]">
          Typing is client UX. Results are route state.
        </h3>
        <p className="mt-4 leading-6 text-muted">
          Debounce only the browser transition that replaces a URL. Do not make component state the source of truth for
          a result set another user cannot open.
        </p>
        <dl className="mt-6 grid gap-4 border-t border-line pt-5 text-sm">
          <div>
            <dt className="font-mono text-[10px] uppercase text-faint">Offset</dt>
            <dd className="mt-1 text-muted">Random page jumps and totals; rows can shift after inserts.</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase text-faint">Cursor</dt>
            <dd className="mt-1 text-muted">Stable forward traversal; opaque token instead of a reliable total.</dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
