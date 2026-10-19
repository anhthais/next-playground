import type { ProductDetail } from '@/features/catalog/types';

interface ProductJsonLdValue {
  '@context': 'https://schema.org';
  '@type': 'Product';
  description: string;
  image: string[];
  name: string;
  offers: {
    '@type': 'Offer';
    availability: string;
    price: string;
    priceCurrency: string;
    url: string;
  };
  url: string;
}

function schemaAvailability(stock: ProductDetail['stock']) {
  return stock === 'sold-out' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock';
}

export function buildProductJsonLd(product: ProductDetail, canonicalBase: URL): ProductJsonLdValue {
  const canonical = new URL(`/products/${product.slug}`, canonicalBase).toString();

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    description: product.description,
    image: product.images.map((image) => new URL(image.path, canonicalBase).toString()),
    name: product.name,
    offers: {
      '@type': 'Offer',
      availability: schemaAvailability(product.stock),
      price: (product.priceAmount / 100).toFixed(2),
      priceCurrency: product.currency,
      url: canonical,
    },
    url: canonical,
  };
}

export function ProductJsonLd({
  canonicalBase,
  product,
}: {
  canonicalBase: URL;
  product: ProductDetail;
}) {
  const serialized = JSON.stringify(buildProductJsonLd(product, canonicalBase)).replaceAll(
    '<',
    '\\u003c',
  );

  return (
    <script
      dangerouslySetInnerHTML={{ __html: serialized }}
      type="application/ld+json"
    />
  );
}
