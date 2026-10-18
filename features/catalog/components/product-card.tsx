import Link from 'next/link';

import { Price } from '@/components/price/price';
import { Card } from '@/components/ui/card';

import type { ProductCardModel } from '../types';
import { ProductMedia } from './product-media';
import { StockStatus } from './stock-status';

export function ProductCard({
  product,
  priority = false,
}: {
  product: ProductCardModel;
  priority?: boolean;
}) {
  return (
    <Card
      className="grid overflow-hidden rounded-xl border border-line bg-surface shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.035)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_1rem_2.2rem_rgb(var(--shadow)/0.12)]"
      role="article"
    >
      <Link
        className="block overflow-hidden bg-surface-subtle [&_img]:aspect-[4/3] [&_img]:transition-transform [&_img]:duration-500 hover:[&_img]:scale-[1.035]"
        href={`/products/${product.slug}`}
        prefetch
      >
        <ProductMedia
          image={product.image}
          priority={priority}
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
      </Link>
      <div className="grid gap-2.5 p-4">
        <p className="m-0 font-mono text-[0.6875rem] font-semibold tracking-[0.08em] text-faint uppercase">
          {product.category.name}
        </p>
        <div className="flex items-baseline justify-between gap-3">
          <h2>
            <Link
              className="text-foreground no-underline"
              href={`/products/${product.slug}`}
              prefetch
            >
              {product.name}
            </Link>
          </h2>
          <Price
            amount={product.priceAmount}
            currency={product.currency}
          />
        </div>
        <p className="m-0 text-sm leading-normal text-muted-foreground">{product.description}</p>
        <StockStatus stock={product.stock} />
      </div>
    </Card>
  );
}
