import Link from 'next/link';
import { Suspense } from 'react';

import { CreateProductForm } from '@/app/(studio)/studio/products/new/_components/create-product-form';
import { listStudioCategories, listStudioImageLibrary } from '@/features/studio/repository';
import { requireRole } from '@/lib/auth/dal';

export default function NewStudioProductPage() {
  return (
    <section className="grid content-start gap-5 [&_h1]:m-0">
      <Link className="w-fit text-sm font-semibold text-primary" href="/studio">Back to Studio</Link>
      <h1>New product</h1>
      <Suspense fallback={<ProductSetupFallback />}>
        <AdminProductForm />
      </Suspense>
    </section>
  );
}

async function AdminProductForm() {
  await requireRole('admin');
  const [categories, images] = await Promise.all([listStudioCategories(), listStudioImageLibrary()]);

  return (
    categories.length === 0 ? (
      <p className="m-0 text-sm text-muted-foreground">Add a category before creating products.</p>
    ) : (
      <CreateProductForm categories={categories} images={images} />
    )
  );
}

function ProductSetupFallback() {
  return (
    <div aria-busy="true" className="rounded-2xl border bg-surface p-6 text-sm text-muted-foreground">
      Loading product setup…
    </div>
  );
}
