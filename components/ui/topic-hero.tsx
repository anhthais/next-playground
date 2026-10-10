import type { ReactNode } from 'react';
import { SectionLabel } from './section-label';

interface TopicHeroProps {
  category: string;
  metadata: readonly string[];
  number: string;
  summary: string;
  title: ReactNode;
}

export function TopicHero({ category, metadata, number, summary, title }: TopicHeroProps) {
  return (
    <section className="pb-20 pt-24 sm:px-[9%] sm:pb-24 sm:pt-32">
      <div className="motion-enter">
        <SectionLabel>{`${number}. ${category}`}</SectionLabel>
      </div>
      <h1 className="motion-enter motion-enter--delayed mt-6 max-w-5xl text-6xl font-semibold leading-[0.9] tracking-[-0.08em] sm:text-8xl lg:text-[120px]">
        {title}
      </h1>
      <p className="motion-enter motion-enter--delayed mt-8 max-w-2xl text-lg leading-7 text-muted">{summary}</p>
      <div className="motion-enter motion-enter--delayed mt-10 flex flex-wrap gap-5 font-mono text-xs text-muted sm:gap-7">
        {metadata.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}
