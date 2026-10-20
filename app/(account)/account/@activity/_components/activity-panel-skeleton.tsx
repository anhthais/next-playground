import { Skeleton } from '@/components/ui/skeleton';

export function ActivityPanelSkeleton() {
  return (
    <section
      aria-busy="true"
      className="grid content-start gap-4 rounded-xl border bg-surface p-[clamp(1.25rem,3vw,2rem)] shadow-[0_0.2rem_1rem_rgb(var(--shadow)/0.04)] transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_0.8rem_1.8rem_rgb(var(--shadow)/0.08)] [&_h2]:m-0 [&_h2]:text-[clamp(1.5rem,3vw,2.25rem)] [&_h2]:tracking-[-0.045em] grid gap-4"
    >
      <Skeleton className="h-8 w-44" />
      {[0, 1, 2].map((row) => (
        <Skeleton
          className="h-14 w-full"
          key={row}
        />
      ))}
    </section>
  );
}
