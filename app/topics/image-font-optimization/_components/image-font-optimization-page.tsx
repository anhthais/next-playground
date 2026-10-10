import { LessonSection } from '@/components/ui/lesson-section';
import { PageShell } from '@/components/ui/page-shell';
import { PrincipleStrip } from '@/components/ui/principle-strip';
import { ProductionPattern } from '@/components/ui/production-pattern';
import { ShipChecklist } from '@/components/ui/ship-checklist';
import { SiteFooter } from '@/components/ui/site-footer';
import { SiteHeader } from '@/components/ui/site-header';
import { TopicHero } from '@/components/ui/topic-hero';
import { principles, shippingSteps } from '../_lib/content';
import { ImageShowcase } from './image-showcase';
import { ImageStrategyLab } from './image-strategy-lab';
import { OptimizationPlayground } from './optimization-playground';

export function ImageFontOptimizationPage() {
  return (
    <PageShell>
      <SiteHeader section="01 · Performance" />

      <TopicHero
        category="Performance"
        metadata={['⌁ App Router', '◷ Next 16', '↗ Dev → Ship']}
        number="01"
        summary="A field guide to the delivery decisions that shape LCP, CLS, and perceived speed in a Next.js application."
        title={
          <>
            Make the browser
            <br />
            <span className="text-faint">wait less.</span>
          </>
        }
      />

      <PrincipleStrip
        description="Image geometry, candidate selection, and font metrics are browser contracts. Express them deliberately before trying to optimize the final bytes."
        heading="Delivery with intent."
        id="image-principles-heading"
        principles={principles}
      />

      <LessonSection
        description="The browser needs a stable box before it can paint. The implementation below shows the two valid geometry contracts and why responsive candidate selection belongs beside CSS layout."
        heading="Geometry before bytes."
        id="image-mental-model-heading"
        label="Mental model"
      >
        <ImageShowcase />
      </LessonSection>

      <LessonSection
        description="Change the delivery contract, then read the active geometry, failure mode, and browser decision. This is where props become observable behavior."
        heading="Make the contract visible."
        id="image-notebook-heading"
        label="Interactive notebook"
      >
        <ImageStrategyLab />
        <OptimizationPlayground />
      </LessonSection>

      <LessonSection
        description="Production performance is a sequence of explicit trade-offs. Record why a resource receives priority and what would make that decision invalid."
        heading="Patterns that survive shipping."
        id="image-patterns-heading"
        label="Production patterns"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <ProductionPattern
            decision="Use preload only after validating that this exact asset is the LCP candidate at the target viewport."
            description="Preloading every image competes with CSS, fonts, and the actual LCP request. The priority belongs to the layout, not the file name."
            label="Recommended pattern"
            title="Preload one intentional image."
            tone="recommended"
          />
          <ProductionPattern
            decision="A blur placeholder improves continuity, but it cannot compensate for incorrect sizes, unstable geometry, or an oversized source image."
            description="Treat placeholders as perceived-loading polish after the delivery contract is correct."
            label="Failure mode"
            title="Placeholder is not optimization."
            tone="avoid"
          />
        </div>
      </LessonSection>

      <ShipChecklist
        checks={shippingSteps.map((step) => ({
          detail: step.detail,
          label: step.title,
        }))}
        description="Optimization is a lifecycle concern. Verify the bytes, browser behavior, and layout stability in production conditions."
        heading="Before it meets a user."
        id="image-ship-heading"
      />

      <SiteFooter />
    </PageShell>
  );
}
