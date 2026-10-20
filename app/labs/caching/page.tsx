import { Suspense } from 'react';

import { compareProductFreshness } from '@/features/labs/cache-evidence';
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
        <dl className="grid gap-3 rounded-xl border bg-surface p-4 shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.035)] [&_h2]:m-0 [&_h2]:text-base [&_dl]:m-0 [&_dl]:grid [&_dl]:gap-2 [&_dl_div]:grid [&_dl_div]:grid-cols-[8rem_1fr] [&_dl_div]:gap-4 [&_dt]:font-mono [&_dt]:text-xs [&_dt]:text-faint [&_dd]:m-0 [&_dd]:[overflow-wrap:anywhere]">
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
