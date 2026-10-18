import { ImageResponse } from 'next/og';

import { getPublishedProductBySlug } from '@/features/catalog/cache';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);

  return new ImageResponse(
    <div
      style={{
        alignItems: 'stretch',
        background: '#f7f7f5',
        color: '#111315',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        justifyContent: 'space-between',
        padding: '72px 80px',
        width: '100%',
      }}
    >
      <div
        style={{ alignItems: 'center', display: 'flex', fontSize: 24, fontWeight: 700, gap: 16 }}
      >
        <div
          style={{
            alignItems: 'center',
            background: '#314cc6',
            borderRadius: 14,
            color: '#ffffff',
            display: 'flex',
            height: 52,
            justifyContent: 'center',
            width: 52,
          }}
        >
          N
        </div>
        Northstar Commerce
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 980 }}>
        <div style={{ color: '#314cc6', fontSize: 24, fontWeight: 700, letterSpacing: 2 }}>
          {product?.category.name.toUpperCase() ?? 'PRODUCT UNAVAILABLE'}
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {product?.name ?? 'Northstar Commerce'}
        </div>
        <div style={{ color: '#596065', fontSize: 30, lineHeight: 1.35 }}>
          {product?.description ?? 'Thoughtful tools for focused work.'}
        </div>
      </div>
      <div
        style={{
          borderTop: '2px solid #daddd8',
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: 24,
        }}
      >
        <span style={{ color: '#596065', fontSize: 22 }}>Production-shaped Next.js commerce</span>
        <span style={{ fontSize: 28, fontWeight: 700 }}>
          {product
            ? new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: product.currency,
              }).format(product.priceAmount / 100)
            : 'northstar.local'}
        </span>
      </div>
    </div>,
    size,
  );
}
