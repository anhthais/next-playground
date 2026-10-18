import type { ProductCardModel } from '../types';
import { ProductCard } from './product-card';

export function ProductGrid({ products }: { products: readonly ProductCardModel[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          priority={index < 2}
          product={product}
        />
      ))}
    </div>
  );
}
