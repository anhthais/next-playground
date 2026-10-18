import 'server-only';

import type { Metadata } from 'next';

import type { ProductDetail } from './types';

export function buildProductMetadata(product: ProductDetail, canonicalBase: URL): Metadata {
  const canonical = new URL(`/products/${product.slug}`, canonicalBase);
  const description = product.description.slice(0, 160);

  return {
    alternates: { canonical },
    description,
    openGraph: {
      description,
      title: product.name,
      type: 'website',
      url: canonical,
    },
    title: product.name,
    twitter: {
      card: 'summary_large_image',
      description,
      title: product.name,
    },
  };
}
