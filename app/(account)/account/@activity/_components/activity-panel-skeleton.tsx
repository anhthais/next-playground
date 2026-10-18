import { Skeleton } from '@/components/ui/skeleton';

export function ActivityPanelSkeleton() {
  return (
    <section
      aria-busy="true"
      className="account-panel grid gap-4"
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
