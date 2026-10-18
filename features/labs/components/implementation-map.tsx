const defaultFiles = [
  'features/catalog/cache.ts — public cached reads',
  'features/labs/scenario.ts — allowlisted fault injection',
  'features/catalog/components/product-*.tsx — streamed regions',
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
