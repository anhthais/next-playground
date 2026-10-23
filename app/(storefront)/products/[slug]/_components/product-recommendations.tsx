import { getRecommendations } from '@/features/catalog/cache';
import { ProductGrid } from '@/features/catalog/components/product-grid';

export async function ProductRecommendations({
  productId,
  categoryId,
}: {
  productId: string;
  categoryId: string;
}) {
  const products = await getRecommendations(productId, categoryId);

  return (
    <section className="grid gap-4 border-t pt-5 [&_h2]:m-0 [&_p]:m-0">
      <h2>More in this category</h2>
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p>More pieces are coming soon.</p>
      )}
    </section>
  );
}
