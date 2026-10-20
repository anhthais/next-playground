import { Price } from '@/components/price/price';
import { ProductMedia } from '@/features/catalog/components/product-media';
import { StockStatus } from '@/features/catalog/components/stock-status';
import type { ProductDetail as ProductDetailModel } from '@/features/catalog/types';

export function ProductDetail({ product }: { product: ProductDetailModel }) {
  return (
    <section className="grid grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] gap-[clamp(1.5rem,5vw,4rem)] max-[760px]:grid-cols-1">
      <div className="grid gap-4">
        {product.images.map((image, index) => (
          <ProductMedia
            image={image}
            key={image.path}
            priority={index === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        ))}
      </div>
      <div className="grid content-start gap-4 [&_h1]:m-0 [&_h1]:text-[clamp(2.5rem,5vw,4.5rem)] [&_h1]:leading-[0.98] [&_h1]:tracking-[-0.06em] [&>p:not(.eyebrow)]:m-0 [&>p:not(.eyebrow)]:leading-relaxed [&>p:not(.eyebrow)]:text-muted-foreground">
        <p className="eyebrow">{product.category.name}</p>
        <h1>{product.name}</h1>
        <Price
          amount={product.priceAmount}
          currency={product.currency}
        />
        <p>{product.description}</p>
        <StockStatus stock={product.stock} />
      </div>
    </section>
  );
}
