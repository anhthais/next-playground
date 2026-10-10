import Link from 'next/link';
import { StatusBadge } from '@/components/ui/status-badge';
import type { TopicDefinition } from '../_lib/topic-types';

interface TopicIndexItemProps {
  topic: TopicDefinition;
}

export function TopicIndexItem({ topic }: TopicIndexItemProps) {
  return (
    <Link
      className="group grid gap-8 border-b border-line bg-surface/80 px-5 py-8 transition-[background-color,border-color] duration-200 hover:bg-surface focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none md:grid-cols-[104px_1fr_2fr_24px] md:items-center md:px-7 md:py-10"
      href={topic.href}
    >
      <div className="flex items-center justify-between md:block">
        <span className="flex self-stretch items-center font-mono text-5xl font-medium leading-none tracking-[-0.08em] text-accent md:text-6xl md:tabular-nums">
          {String(topic.number).padStart(2, '0')}
        </span>
        <div className="md:hidden">
          <StatusBadge status={topic.status} />
        </div>
      </div>

      <div>
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent">{topic.category}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] md:text-[28px]">{topic.title}</h3>
      </div>

      <div className="min-w-0">
        <p className="max-w-xl text-sm leading-6 text-muted md:text-[15px]">{topic.summary}</p>
        <div className="mt-5 hidden md:block">
          <StatusBadge status={topic.status} />
        </div>
      </div>

      <span
        aria-hidden="true"
        className="hidden text-xl text-faint transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none md:block"
      >
        →
      </span>
    </Link>
  );
}
