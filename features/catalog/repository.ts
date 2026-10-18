import 'server-only';

import { and, asc, count, desc, eq, gt, ilike, lt, ne, or, type SQL } from 'drizzle-orm';

import { db } from '@/lib/db/client';
import {
  categories,
  inventoryItems,
  productImages,
  products,
  reviews,
  users,
} from '@/lib/db/schema';

import {
  type CatalogPage,
  catalogPageSize,
  type CatalogSearch,
  type ProductCardModel,
  type ProductDetail,
  type ProductDiscoveryEntry,
  type ProductImageModel,
  type ReviewModel,
  type StockState,
} from './types';

const pageSize = catalogPageSize;

interface ProductRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceAmount: number;
  currency: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  createdAt: Date;
  updatedAt: Date;
  imagePath: string | null;
  imageAlt: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  availableQuantity: number | null;
  lowStockThreshold: number | null;
}

interface CursorPayload {
  id: string;
  value: number | string;
}

function getStockState(
  availableQuantity: number | null,
  lowStockThreshold: number | null,
): StockState {
  if (!availableQuantity) {
    return 'sold-out';
  }
  if (availableQuantity <= (lowStockThreshold ?? 0)) {
    return 'low-stock';
  }

  return 'in-stock';
}

function toImage(row: ProductRow): ProductImageModel {
  if (
    row.imagePath === null ||
    row.imageAlt === null ||
    row.imageWidth === null ||
    row.imageHeight === null
  ) {
    throw new Error(`Published product ${row.slug} is missing its primary image.`);
  }

  return {
    path: row.imagePath,
    alt: row.imageAlt,
    width: row.imageWidth,
    height: row.imageHeight,
  };
}

function toProductCard(row: ProductRow): ProductCardModel {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    priceAmount: row.priceAmount,
    currency: row.currency,
    updatedAt: row.updatedAt,
    category: { name: row.categoryName, slug: row.categorySlug },
    image: toImage(row),
    stock: getStockState(row.availableQuantity, row.lowStockThreshold),
  };
}

function productSelection() {
  return {
    id: products.id,
    slug: products.slug,
    name: products.name,
    description: products.description,
    priceAmount: products.priceAmount,
    currency: products.currency,
    categoryId: categories.id,
    categoryName: categories.name,
    categorySlug: categories.slug,
    createdAt: products.createdAt,
    updatedAt: products.updatedAt,
    imagePath: productImages.path,
    imageAlt: productImages.alt,
    imageWidth: productImages.width,
    imageHeight: productImages.height,
    availableQuantity: inventoryItems.availableQuantity,
    lowStockThreshold: inventoryItems.lowStockThreshold,
  };
}

function publishedProductConditions(search?: CatalogSearch): SQL | undefined {
  const conditions: SQL[] = [eq(products.status, 'published'), eq(productImages.sortOrder, 0)];

  if (search?.q) {
    const query = `%${search.q}%`;
    conditions.push(or(ilike(products.name, query), ilike(products.description, query)) as SQL);
  }

  if (search?.category) {
    conditions.push(eq(categories.slug, search.category));
  }

  return and(...conditions);
}

function encodeCursor(payload: CursorPayload): string {
  return Buffer.from(JSON.stringify(payload)).toString('base64url');
}

function decodeCursor(cursor: string | null): CursorPayload | null {
  if (!cursor) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8')) as CursorPayload;
    if (
      typeof decoded.id !== 'string' ||
      decoded.id.length === 0 ||
      (typeof decoded.value !== 'string' && typeof decoded.value !== 'number')
    ) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

function cursorCondition(search: CatalogSearch): SQL | undefined {
  const cursor = decodeCursor(search.cursor);
  if (!cursor) {
    return undefined;
  }

  // The id tie-breaker makes keyset pagination stable when primary sort values are equal.
  if (search.sort === 'price-asc') {
    return or(
      gt(products.priceAmount, Number(cursor.value)),
      and(eq(products.priceAmount, Number(cursor.value)), gt(products.id, cursor.id)),
    );
  }

  if (search.sort === 'price-desc') {
    return or(
      lt(products.priceAmount, Number(cursor.value)),
      and(eq(products.priceAmount, Number(cursor.value)), lt(products.id, cursor.id)),
    );
  }

  const createdAt = new Date(String(cursor.value));
  if (Number.isNaN(createdAt.getTime())) {
    return undefined;
  }

  return or(
    lt(products.createdAt, createdAt),
    and(eq(products.createdAt, createdAt), lt(products.id, cursor.id)),
  );
}

function sortOrder(search: CatalogSearch) {
  if (search.sort === 'price-asc') {
    return [asc(products.priceAmount), asc(products.id)] as const;
  }
  if (search.sort === 'price-desc') {
    return [desc(products.priceAmount), desc(products.id)] as const;
  }

  return [desc(products.createdAt), desc(products.id)] as const;
}

function nextCursorFor(item: ProductRow, search: CatalogSearch): string {
  if (search.sort === 'price-asc' || search.sort === 'price-desc') {
    return encodeCursor({ id: item.id, value: item.priceAmount });
  }

  return encodeCursor({ id: item.id, value: item.createdAt.toISOString() });
}

function productsQuery() {
  return db
    .select(productSelection())
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .innerJoin(productImages, eq(productImages.productId, products.id))
    .leftJoin(inventoryItems, eq(inventoryItems.productId, products.id));
}

export async function listFeaturedProductsUncached(): Promise<readonly ProductCardModel[]> {
  const rows = await productsQuery()
    .where(publishedProductConditions())
    .orderBy(desc(products.createdAt), desc(products.id))
    .limit(4);

  return rows.map(toProductCard);
}

export async function searchProductsUncached(search: CatalogSearch): Promise<CatalogPage> {
  const conditions = [publishedProductConditions(search), cursorCondition(search)].filter(
    (condition): condition is SQL => condition !== undefined,
  );
  const where = and(...conditions);
  const [rows, totals] = await Promise.all([
    productsQuery()
      .where(where)
      .orderBy(...sortOrder(search))
      .limit(pageSize + 1),
    db
      .select({ value: count() })
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .innerJoin(productImages, eq(productImages.productId, products.id))
      .where(publishedProductConditions(search)),
  ]);
  const hasMore = rows.length > pageSize;
  const visibleRows = hasMore ? rows.slice(0, pageSize) : rows;
  const lastRow = visibleRows.at(-1);

  return {
    items: visibleRows.map(toProductCard),
    totalCount: totals[0]?.value ?? 0,
    nextCursor: hasMore && lastRow ? nextCursorFor(lastRow, search) : null,
    page: search.page,
  };
}

export async function getPublishedProductBySlugUncached(
  slug: string,
): Promise<ProductDetail | null> {
  const rows = await productsQuery()
    .where(and(eq(products.status, 'published'), eq(products.slug, slug)))
    .orderBy(asc(productImages.sortOrder));
  const primaryRow = rows[0];
  if (!primaryRow) {
    return null;
  }

  const images = rows.map((row) => toImage(row));

  return {
    ...toProductCard(primaryRow),
    categoryId: primaryRow.categoryId,
    images,
  };
}

export async function getPreviewProductBySlugUncached(slug: string): Promise<ProductDetail | null> {
  const rows = await productsQuery()
    .where(eq(products.slug, slug))
    .orderBy(asc(productImages.sortOrder));
  const primaryRow = rows[0];

  if (!primaryRow) {
    return null;
  }

  return {
    ...toProductCard(primaryRow),
    categoryId: primaryRow.categoryId,
    images: rows.map((row) => toImage(row)),
  };
}

export async function listPublishedProductSlugsUncached(): Promise<readonly string[]> {
  const rows = await db
    .select({ slug: products.slug })
    .from(products)
    .where(eq(products.status, 'published'))
    .orderBy(asc(products.slug));

  return rows.map((row) => row.slug);
}

export async function listPublishedProductDiscoveryEntriesUncached(): Promise<
  readonly ProductDiscoveryEntry[]
> {
  return db
    .select({
      categorySlug: categories.slug,
      slug: products.slug,
      updatedAt: products.updatedAt,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.status, 'published'))
    .orderBy(asc(products.slug));
}

export async function getProductReviewsUncached(
  productId: string,
): Promise<readonly ReviewModel[]> {
  const rows = await db
    .select({
      id: reviews.id,
      author: users.displayName,
      rating: reviews.rating,
      body: reviews.body,
      createdAt: reviews.createdAt,
    })
    .from(reviews)
    .innerJoin(users, eq(reviews.userId, users.id))
    .where(eq(reviews.productId, productId))
    .orderBy(desc(reviews.createdAt));

  return rows;
}

export async function getRecommendationsUncached(
  productId: string,
  categoryId: string,
): Promise<readonly ProductCardModel[]> {
  const rows = await productsQuery()
    .where(
      and(
        eq(products.status, 'published'),
        eq(products.categoryId, categoryId),
        ne(products.id, productId),
        eq(productImages.sortOrder, 0),
      ),
    )
    .orderBy(desc(products.createdAt), desc(products.id))
    .limit(4);

  return rows.map(toProductCard);
}
