import { Suspense } from 'react';

import { compareProductFreshness } from '@/features/labs/cache-evidence';
import { labPanelClassName } from '@/features/labs/components/lab-panel';
import { db } from '@/lib/db/client';
import { products } from '@/lib/db/schema';

export default function CachingLab() {
  return (
    <Suspense fallback={<p className="status-message">Loading cache evidence…</p>}>
      <CacheEvidence />
    </Suspense>
  );
}

async function CacheEvidence() {
  const [product] = await db
    .select({ id: products.id })
    .from(products)
    .orderBy(products.createdAt)
    .limit(1);
  const productId = product?.id;
  const evidence = productId ? await compareProductFreshness(productId) : null;

  return (
    <section className="page-intro">
      <p className="eyebrow">Cache evidence</p>
      <h1>Compare catalog cache with database state.</h1>
      {evidence ? (
        <dl className={labPanelClassName}>
          <div>
            <dt>Cached product</dt>
            <dd>{evidence.cached?.updatedAt.toISOString() ?? 'not published'}</dd>
          </div>
          <div>
            <dt>Database row</dt>
            <dd>{evidence.database?.updatedAt.toISOString() ?? 'missing'}</dd>
          </div>
        </dl>
      ) : (
        <p className="status-message">No product is available.</p>
      )}
    </section>
  );
}
