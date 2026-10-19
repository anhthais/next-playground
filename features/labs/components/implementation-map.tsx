const defaultFiles = [
  'features/catalog/cache.ts — public cached reads',
  'lib/labs/scenario.ts — allowlisted fault injection',
  'app/(storefront)/products/[slug]/_components — streamed regions',
];

export function ImplementationMap({ files = defaultFiles }: { files?: readonly string[] }) {
  return (
    <section className="implementation-map">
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
