import { getProductReviews } from '@/features/catalog/cache';
import { applyLabScenario, readLabScenario } from '@/lib/labs/scenario';

export async function ProductReviews({ productId }: { productId: string }) {
  const scenario = await readLabScenario();
  await applyLabScenario('reviews', scenario);
  const reviews = await getProductReviews(productId);

  return (
    <section className="grid gap-4 border-t pt-5 [&_h2]:m-0 [&_p]:m-0">
      <h2>Reviews</h2>
      {reviews.length === 0 ? <p>No reviews yet.</p> : null}
      <div className="grid gap-4 [&_article]:grid [&_article]:gap-3 [&_article]:rounded-xl [&_article]:border [&_article]:bg-surface [&_article]:p-4 [&_article]:shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.035)] [&_p]:leading-relaxed [&_p]:text-muted-foreground">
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
