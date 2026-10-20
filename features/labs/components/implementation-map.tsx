const defaultFiles = [
  'features/catalog/cache.ts — public cached reads',
  'lib/labs/scenario.ts — allowlisted fault injection',
  'app/(storefront)/products/[slug]/_components — streamed regions',
];

export function ImplementationMap({ files = defaultFiles }: { files?: readonly string[] }) {
  return (
    <section className="grid gap-3 rounded-xl border bg-surface p-4 shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.035)] [&_h2]:m-0 [&_h2]:text-base [&_ul]:m-0 [&_ul]:grid [&_ul]:gap-2 [&_ul]:pl-5 [&_ul]:text-muted-foreground">
      <h2>Implementation map</h2>
      <ul>
        {files.map((file) => (
          <li key={file}>
            <code>{file}</code>
          </li>
        ))}
      </ul>
    </section>
  );
}
