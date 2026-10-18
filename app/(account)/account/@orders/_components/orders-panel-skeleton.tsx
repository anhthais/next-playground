import { Skeleton } from '@/components/ui/skeleton';

export function OrdersPanelSkeleton() {
  return (
    <section
      aria-busy="true"
      className="account-panel account-panel-wide grid gap-4"
    >
      <Skeleton className="h-8 w-52" />
      {[0, 1, 2].map((row) => (
        <Skeleton
          className="h-16 w-full"
          key={row}
        />
      ))}
    </section>
  );
}
