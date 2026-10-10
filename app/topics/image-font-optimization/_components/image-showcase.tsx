import Image from 'next/image';
import { SectionLabel } from '@/components/ui/section-label';
import { performanceImages } from '../_lib/images';

export function ImageShowcase() {
  return (
    <section className="grid gap-5 lg:grid-cols-[1.35fr_0.8fr]">
      <article className="rounded-[20px] border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,13,14,0.03)]">
        <SectionLabel>
          Remote asset · <code>next/image</code>
        </SectionLabel>

        <div className="relative mt-5 aspect-[1.55] overflow-hidden rounded-xl bg-surface-subtle">
          <Image
            alt={performanceImages.hero.alt}
            blurDataURL={performanceImages.hero.blurDataURL}
            className="object-cover"
            fill
            placeholder="blur"
            preload
            sizes="(max-width: 1024px) 100vw, 60vw"
            src={performanceImages.hero.src}
          />
          <div className="absolute inset-x-4 bottom-4 flex justify-between font-mono text-[11px] uppercase text-white">
            <span>preload + blur</span>
            <span>AVIF / WebP</span>
          </div>
        </div>

        <div className="px-1 pb-1 pt-6">
          <h2 className="text-2xl font-semibold tracking-[-0.05em]">Let intent drive the network.</h2>
          <p className="mt-2 leading-6 text-muted">
            The hero image is the LCP candidate: it is preloaded, responsive, and visually stable while the full asset
            arrives.
          </p>
        </div>
      </article>

      <article className="rounded-[20px] border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,13,14,0.03)]">
        <SectionLabel>
          Local asset · <code>public/images</code>
        </SectionLabel>
        <div className="my-5 overflow-hidden rounded-xl">
          <Image
            alt={performanceImages.diagram.alt}
            className="h-auto w-full"
            height={360}
            src={performanceImages.diagram.src}
            width={560}
          />
        </div>
        <h2 className="text-2xl font-semibold tracking-[-0.05em]">Static doesn’t mean unoptimized.</h2>
        <p className="mt-2 leading-6 text-muted">
          Local files still benefit from transformation, caching, and explicit dimensions through{' '}
          <code>next/image</code>.
        </p>
      </article>
    </section>
  );
}
