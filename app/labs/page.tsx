import Link from 'next/link';

export default function LabsPage() {
  const labs = [
    ['Rendering', '/labs/rendering', 'Streaming, Suspense, and isolated failures.'],
    ['Caching', '/labs/caching', 'Cached reads, database freshness, and invalidation.'],
    ['Mutations', '/labs/mutations', 'Authorization, transactions, idempotency, and receipts.'],
    ['Routing', '/labs/routing', 'Soft navigation, slots, interception, preview, and metadata.'],
    ['Request lifecycle', '/labs/request-lifecycle', 'Correlation across server runtime events.'],
    ['Runtime', '/labs/runtime', 'Health, readiness, build identity, and safe telemetry.'],
  ] as const;

  return (
    <section className="page-intro">
      <p className="eyebrow">Systems lab</p>
      <h1>Observe production behavior through the product itself.</h1>
      <p>
        Each lab is a small control surface over the same implementation paths used by the
        storefront.
      </p>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-3">
        {labs.map(([name, href, description]) => (
          <Link
            className="grid gap-2 rounded-2xl border bg-surface p-[1.1rem] text-foreground no-underline transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-[0_0.8rem_1.8rem_rgb(var(--shadow)/0.1)] [&_span]:text-muted-foreground"
            href={href}
            key={href}
          >
            <strong>{name}</strong>
            <span>{description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
