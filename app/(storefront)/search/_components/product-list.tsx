import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { Price } from '@/components/price/price';
import { ProductMedia } from '@/features/catalog/components/product-media';
import { StockStatus } from '@/features/catalog/components/stock-status';
import type { ProductCardModel } from '@/features/catalog/types';

import styles from './product-list.module.css';

export function ProductList({ products }: { products: readonly ProductCardModel[] }) {
  return (
    <div className={styles.list}>
      {products.map((product, index) => (
        <article
          className={styles.row}
          key={product.id}
        >
          <Link
            aria-label={`View ${product.name}`}
            className={styles.media}
            href={`/products/${product.slug}`}
          >
            <ProductMedia
              image={product.image}
              priority={index === 0}
              sizes="(min-width: 760px) 12rem, 100vw"
            />
          </Link>
          <div className={styles.content}>
            <p className="eyebrow">{product.category.name}</p>
            <h3>
              <Link href={`/products/${product.slug}`}>{product.name}</Link>
            </h3>
            <p className={styles.description}>{product.description}</p>
            <StockStatus stock={product.stock} />
          </div>
          <div className={styles.action}>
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
