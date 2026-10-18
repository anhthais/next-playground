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
      <div className="lab-index">
        {labs.map(([name, href, description]) => (
          <Link
            className="lab-index-item"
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
