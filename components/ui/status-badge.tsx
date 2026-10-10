import type { TopicStatus } from '@/app/_lib/topic-types';

interface StatusBadgeProps {
  status: TopicStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-signal shadow-[0_0_0_3px_var(--signal-soft)]" />
      {status}
    </span>
  );
}
