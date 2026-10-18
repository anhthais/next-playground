export const catalogSorts = ['featured', 'price-asc', 'price-desc', 'newest'] as const;
export const catalogPageSize = 6;

export type CatalogSort = (typeof catalogSorts)[number];
export type CatalogView = 'list' | 'grid';

export interface CatalogSearch {
  q: string;
  category: string | null;
  sort: CatalogSort;
  cursor: string | null;
  view: CatalogView;
  page: number;
  priorCursors: readonly string[];
}

export interface ProductImageModel {
  path: string;
  alt: string;
  width: number;
  height: number;
}

export type StockState = 'in-stock' | 'low-stock' | 'sold-out';

export interface ProductCardModel {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceAmount: number;
  currency: string;
  updatedAt: Date;
  category: {
    name: string;
    slug: string;
  };
  image: ProductImageModel;
  stock: StockState;
}

export interface ProductDetail extends ProductCardModel {
  categoryId: string;
  images: readonly ProductImageModel[];
}

export interface CatalogPage {
  items: readonly ProductCardModel[];
  totalCount: number;
  nextCursor: string | null;
  page: number;
}

export interface ReviewModel {
  id: string;
  author: string;
  rating: number;
  body: string;
  createdAt: Date;
}

export interface ProductDiscoveryEntry {
  categorySlug: string;
  slug: string;
  updatedAt: Date;
}
