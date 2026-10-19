import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { InventoryEditor } from '@/app/(studio)/studio/products/[productId]/_components/inventory-editor';
import { ProductEditor } from '@/app/(studio)/studio/products/[productId]/_components/product-editor';
import { getStudioProduct } from '@/features/studio/repository';
import { requireRole } from '@/lib/auth/dal';

import { ProductEditorSkeleton } from './_components/product-editor-skeleton';

export default function StudioProductPage({ params }: PageProps<'/studio/products/[productId]'>) {
  return (
    <Suspense fallback={<ProductEditorSkeleton />}>
      <StudioProductContent params={params} />
    </Suspense>
  );
}

async function StudioProductContent({
  params,
}: Pick<PageProps<'/studio/products/[productId]'>, 'params'>) {
  await requireRole('admin');
  const { productId } = await params;
  const product = await getStudioProduct(productId);
  if (!product) {
    notFound();
  }
  return (
    <section className="studio-editor">
      <h1>{product.name}</h1>
      <ProductEditor product={product} />
      <InventoryEditor product={product} />
    </section>
  );
}
