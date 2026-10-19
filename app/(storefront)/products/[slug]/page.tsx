import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache, Suspense } from 'react';

import { ProductDetail } from '@/app/(storefront)/products/[slug]/_components/product-detail';
import { ProductJsonLd } from '@/app/(storefront)/products/[slug]/_components/product-json-ld';
import { ProductRecommendations } from '@/app/(storefront)/products/[slug]/_components/product-recommendations';
import { ProductReviews } from '@/app/(storefront)/products/[slug]/_components/product-reviews';
import { RegionError } from '@/components/region-error/region-error';
import { Skeleton } from '@/components/ui/skeleton';
import { getPublishedProductBySlug, listPublishedProductSlugs } from '@/features/catalog/cache';
import { buildProductMetadata } from '@/features/catalog/metadata';
import { resolveProductForRequest } from '@/features/catalog/preview';
import { RoutingProbe } from '@/features/labs/components/routing-probe';
import { serverEnv } from '@/lib/env/server';

import { AddToCartForm } from './_components/add-to-cart-form';

const getProduct = cache(getPublishedProductBySlug);

export async function generateStaticParams() {
  const slugs = await listPublishedProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/products/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) {
    return {};
  }

  return buildProductMetadata(product, new URL(serverEnv.APP_URL));
}

export default async function ProductPage({ params }: PageProps<'/products/[slug]'>) {
  const { slug } = await params;
  const { preview, product } = await resolveProductForRequest(slug);
  if (!product) {
    notFound();
  }

  return (
    <main className="page-content">
      {preview ? null : (
        <ProductJsonLd
          canonicalBase={new URL(serverEnv.APP_URL)}
          product={product}
        />
      )}
      <Suspense fallback={null}>
        <RoutingProbe
          evidence={{
            dataPolicy: preview ? 'preview-uncached' : 'public-cached',
            matchedSlots: [],
            navigationHint: 'hard',
            presentation: 'full-page',
            preview,
          }}
        />
      </Suspense>
      <ProductDetail product={product} />
      <AddToCartForm
        disabled={preview || product.stock === 'sold-out'}
        productId={product.id}
      />
      <div className="product-regions">
        <RegionError title="Reviews">
          <Suspense fallback={<RegionSkeleton title="Loading reviews" />}>
            <ProductReviews productId={product.id} />
          </Suspense>
        </RegionError>
        <RegionError title="Recommendations">
          <Suspense fallback={<RegionSkeleton title="Loading recommendations" />}>
            <ProductRecommendations
              categoryId={product.categoryId}
              productId={product.id}
            />
          </Suspense>
        </RegionError>
      </div>
    </main>
  );
}

function RegionSkeleton({ title }: { title: string }) {
  return (
    <Skeleton
      aria-label={title}
      className="h-48"
    />
  );
}
