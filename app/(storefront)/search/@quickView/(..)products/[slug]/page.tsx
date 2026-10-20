import { io } from 'next/cache';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { getPublishedProductBySlug } from '@/features/catalog/cache';
import { RoutingProbe } from '@/features/labs/components/routing-probe';

import { ProductQuickView } from './_components/product-quick-view';
import { QuickViewDialog } from './_components/quick-view-dialog';

export default function InterceptedProductPage({ params }: PageProps<'/products/[slug]'>) {
  return (
    <Suspense fallback={null}>
      <QuickViewContent params={params} />
    </Suspense>
  );
}

async function QuickViewContent({ params }: { params: PageProps<'/products/[slug]'>['params'] }) {
  await io();
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <QuickViewDialog label={`Quick view: ${product.name}`}>
      <ProductQuickView product={product} />
      <Suspense fallback={null}>
        <RoutingProbe
          evidence={{
            dataPolicy: 'public-cached',
            matchedSlots: ['quickView'],
            navigationHint: 'soft-expected',
            presentation: 'quick-view',
            preview: false,
          }}
        />
      </Suspense>
    </QuickViewDialog>
  );
}
