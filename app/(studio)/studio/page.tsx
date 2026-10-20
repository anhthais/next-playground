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
    <section className="grid content-start gap-6 [&_h1]:m-0">
      <h1>Studio</h1>
      <ul className="m-0 grid list-none gap-[0.65rem] p-0">
        {products.map((product) => (
          <li
            className="flex items-center justify-between gap-4 rounded-xl border bg-surface px-5 py-4 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_0.6rem_1.4rem_rgb(var(--shadow)/0.08)] [&_a]:font-semibold [&_a]:text-foreground [&_a]:no-underline [&_a:hover]:text-primary"
            key={product.id}
          >
            <Link href={`/studio/products/${product.id}`}>{product.name}</Link>
            <span className="rounded-full bg-[var(--signal-soft)] px-[0.6rem] py-[0.35rem] font-mono text-[0.625rem] font-bold tracking-[0.06em] text-signal uppercase">
              {product.status}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
