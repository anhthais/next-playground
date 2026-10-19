import { getProductReviews } from '@/features/catalog/cache';
import { applyLabScenario, readLabScenario } from '@/lib/labs/scenario';

export async function ProductReviews({ productId }: { productId: string }) {
  const scenario = await readLabScenario();
  await applyLabScenario('reviews', scenario);
  const reviews = await getProductReviews(productId);

  return (
    <section className="product-region">
      <h2>Reviews</h2>
      {reviews.length === 0 ? <p>No reviews yet.</p> : null}
      <div className="review-list">
        {reviews.map((review) => (
          <article key={review.id}>
            <strong>{review.author}</strong>
            <span aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}</span>
            <p>{review.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
