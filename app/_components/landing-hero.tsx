import { RuntimeCore } from './runtime-core/runtime-core';

export function LandingHero() {
  return (
    <section className="landing-hero relative isolate border-x border-line" aria-labelledby="landing-title">
      <div aria-hidden="true" className="precision-grid pointer-events-none absolute inset-0" />

      <div className="relative">
        <div className="landing-hero__heading px-5 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-18">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
            Modern Next.js · Field notes 2026
          </p>
          <h1
            className="motion-enter mt-12 max-w-4xl text-balance text-[clamp(4rem,9vw,8rem)] font-semibold leading-[0.84] tracking-[-0.075em] lg:mt-16"
            id="landing-title"
          >
            Learn the system.
            <span className="block text-faint">Ship the detail.</span>
          </h1>
        </div>

        <div className="landing-hero__visual motion-enter motion-enter--delayed border-y border-line">
          <div aria-hidden="true" className="precision-grid pointer-events-none absolute inset-0 opacity-60" />
          <RuntimeCore />
        </div>
      </div>
    </section>
  );
}
