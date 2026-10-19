import { getRecommendations } from '@/features/catalog/cache';
import { ProductGrid } from '@/features/catalog/components/product-grid';
import { applyLabScenario, readLabScenario } from '@/lib/labs/scenario';

export async function ProductRecommendations({
  productId,
  categoryId,
}: {
  productId: string;
  categoryId: string;
}) {
  const scenario = await readLabScenario();
  await applyLabScenario('recommendations', scenario);
  const products = await getRecommendations(productId, categoryId);

  return (
    <section className="product-region">
      <h2>More in this category</h2>
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p>More pieces are coming soon.</p>
      )}
    </section>
  );
}
