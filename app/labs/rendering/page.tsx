import Link from 'next/link';
import { connection } from 'next/server';
import { Suspense } from 'react';

import { EvidencePanel } from '@/app/labs/rendering/_components/evidence-panel';
import { buttonVariants } from '@/components/button/button-variants';
import { RegionError } from '@/components/region-error/region-error';
import { Button } from '@/components/ui/button';
import { getPublishedProductBySlug } from '@/features/catalog/cache';
import { ImplementationMap } from '@/features/labs/components/implementation-map';
import {
  completeRecommendationsEvidence,
  completeReviewsEvidence,
  createRenderEvidence,
  type RenderEvidence,
} from '@/features/labs/evidence';

import { setLabScenario } from './actions';

const scenarios = [
  ['normal', 'Normal response'],
  ['reviews-delay', 'Delay reviews'],
  ['recommendations-delay', 'Delay recommendations'],
  ['reviews-fail', 'Fail reviews'],
  ['recommendations-fail', 'Fail recommendations'],
] as const;

export default function RenderingLab() {
  return (
    <Suspense fallback={<p className="status-message">Loading rendering evidence…</p>}>
      <RenderingLabContent />
    </Suspense>
  );
}

async function RenderingLabContent() {
  await connection();
  const evidence = await createRenderEvidence();
  const product = await getPublishedProductBySlug('aurora-desk-lamp');
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow">Rendering lab</p>
        <h1>Make streaming and failure boundaries observable.</h1>
        <p>
          Choose an allowlisted scenario, then visit the product route. The product shell remains
          while the targeted region delays or fails.
        </p>
        <Link
          className={buttonVariants()}
          href="/products/aurora-desk-lamp"
        >
          Open the reference product
        </Link>
      </section>
      <form
        action={setLabScenario}
        className="flex flex-wrap gap-3"
      >
        {scenarios.map(([value, label]) => (
          <Button
            variant="outline"
            key={value}
            name="scenario"
            type="submit"
            value={value}
          >
            {label}
          </Button>
        ))}
      </form>
      <EvidencePanel evidence={evidence} />
      {product ? (
        <div className="grid gap-4">
          <RegionError title="Review evidence">
            <Suspense fallback={<EvidenceFallback label="Waiting for reviews…" />}>
              <ReviewsEvidence
                evidence={evidence}
                productId={product.id}
              />
            </Suspense>
          </RegionError>
          <RegionError title="Recommendation evidence">
            <Suspense fallback={<EvidenceFallback label="Waiting for recommendations…" />}>
              <RecommendationsEvidence
                categoryId={product.categoryId}
                evidence={evidence}
                productId={product.id}
              />
            </Suspense>
          </RegionError>
        </div>
      ) : null}
      <ImplementationMap />
    </>
  );
}

async function ReviewsEvidence({
  evidence,
  productId,
}: {
  evidence: RenderEvidence;
  productId: string;
}) {
  return <EvidencePanel evidence={await completeReviewsEvidence(evidence, productId)} />;
}

async function RecommendationsEvidence({
  evidence,
  productId,
  categoryId,
}: {
  evidence: RenderEvidence;
  productId: string;
  categoryId: string;
}) {
  return (
    <EvidencePanel
      evidence={await completeRecommendationsEvidence(evidence, productId, categoryId)}
    />
  );
}

function EvidenceFallback({ label }: { label: string }) {
  return <p className="status-message">{label}</p>;
}
