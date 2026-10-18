import Link from 'next/link';
import { Suspense } from 'react';

import { listStudioProducts } from '@/features/studio/repository';
import { requireRole } from '@/lib/auth/dal';

import { StudioIndexSkeleton } from './_components/studio-index-skeleton';

export default function StudioPage() {
  return (
    <Suspense fallback={<StudioIndexSkeleton />}>
      <StudioContent />
    </Suspense>
  );
}

async function StudioContent() {
  await requireRole('admin');
  const products = await listStudioProducts();
  return (
    <section className="studio-index">
      <h1>Studio</h1>
      <ul className="studio-list">
        {products.map((product) => (
          <li
            className="studio-list-item"
            key={product.id}
          >
            <Link href={`/studio/products/${product.id}`}>{product.name}</Link>
            <span className="studio-status">{product.status}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
