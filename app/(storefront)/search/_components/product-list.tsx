import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { Price } from '@/components/price/price';
import { ProductMedia } from '@/features/catalog/components/product-media';
import { StockStatus } from '@/features/catalog/components/stock-status';
import type { ProductCardModel } from '@/features/catalog/types';

export function ProductList({ products }: { products: readonly ProductCardModel[] }) {
  return (
    <div className="grid gap-[0.85rem]">
      {products.map((product, index) => (
        <article
          className="group grid grid-cols-[minmax(8rem,12rem)_minmax(0,1fr)_auto] items-center gap-[clamp(1rem,2vw,1.5rem)] overflow-hidden rounded-2xl border bg-surface shadow-[0_0.25rem_1.2rem_rgb(var(--shadow)/0.04)] max-[760px]:grid-cols-[6.5rem_minmax(0,1fr)] max-[760px]:gap-[0.9rem]"
          key={product.id}
        >
          <Link
            aria-label={`View ${product.name}`}
            className="block self-stretch overflow-hidden bg-surface-subtle [&_img]:size-full [&_img]:min-h-44 [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-300 group-hover:[&_img]:scale-[1.025] motion-reduce:[&_img]:transition-none max-[760px]:[&_img]:min-h-full"
            href={`/products/${product.slug}`}
          >
            <ProductMedia
              image={product.image}
              priority={index === 0}
              sizes="(min-width: 760px) 12rem, 100vw"
            />
          </Link>
          <div className="grid min-w-0 content-center gap-[0.45rem] py-4 max-[760px]:pt-[0.9rem] max-[760px]:pr-[0.9rem] max-[760px]:pb-0 [&_h3]:m-0 [&_h3]:text-[clamp(1.15rem,2vw,1.5rem)] [&_h3]:tracking-[-0.04em] [&_h3_a]:text-foreground [&_h3_a]:no-underline">
            <p className="eyebrow">{product.category.name}</p>
            <h3>
              <Link href={`/products/${product.slug}`}>{product.name}</Link>
            </h3>
            <p className="m-0 text-sm leading-[1.55] text-muted-foreground max-[760px]:hidden">
              {product.description}
            </p>
            <StockStatus stock={product.stock} />
          </div>
          <div className="grid justify-items-end gap-[0.8rem] py-4 pr-5 whitespace-nowrap max-[760px]:col-span-full max-[760px]:flex max-[760px]:items-center max-[760px]:justify-between max-[760px]:pt-0 max-[760px]:pr-[0.9rem] max-[760px]:pb-[0.9rem] max-[760px]:pl-[0.9rem]">
            <Price
              amount={product.priceAmount}
              currency={product.currency}
            />
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href={`/products/${product.slug}`}
            >
              View product <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
