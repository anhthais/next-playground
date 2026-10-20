import { buttonVariants } from '@/components/button/button-variants';
import { Price } from '@/components/price/price';
import { ProductMedia } from '@/features/catalog/components/product-media';
import { StockStatus } from '@/features/catalog/components/stock-status';
import type { ProductDetail } from '@/features/catalog/types';

export function ProductQuickView({ product }: { product: ProductDetail }) {
  return (
    <article className="grid grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] max-[760px]:min-h-0 max-[760px]:grid-cols-1">
      <div className="flex items-center justify-center overflow-hidden bg-surface-subtle p-4 rounded-lg">
        <ProductMedia
          image={product.image}
          priority
          sizes="(min-width: 768px) 38rem, 100vw"
        />
      </div>
      <div className="grid content-center gap-4 p-[clamp(2rem,5vw,4rem)]">
        <p className="eyebrow">{product.category.name}</p>
        <h2 className="m-0 text-[clamp(2rem,4vw,3.5rem)] leading-none tracking-[-0.055em]">
          {product.name}
        </h2>
        <Price
          amount={product.priceAmount}
          currency={product.currency}
        />
        <p className="m-0 leading-relaxed text-muted-foreground">{product.description}</p>
        <StockStatus stock={product.stock} />
        <a
          className={buttonVariants()}
          href={`/products/${product.slug}`}
        >
          Open full product page
        </a>
      </div>
    </article>
  );
}
