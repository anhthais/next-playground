import { Price } from '@/components/price/price';
import { ProductMedia } from '@/features/catalog/components/product-media';
import { StockStatus } from '@/features/catalog/components/stock-status';
import type { ProductDetail as ProductDetailModel } from '@/features/catalog/types';

export function ProductDetail({ product }: { product: ProductDetailModel }) {
  return (
    <section className="product-detail">
      <div className="product-detail-media">
        {product.images.map((image, index) => (
          <ProductMedia
            image={image}
            key={image.path}
            priority={index === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        ))}
      </div>
      <div className="product-detail-copy">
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
