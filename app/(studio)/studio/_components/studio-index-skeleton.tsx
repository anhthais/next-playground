import { Skeleton } from '@/components/ui/skeleton';

export function StudioIndexSkeleton() {
  return (
    <section
      aria-busy="true"
      className="studio-grid"
    >
      <Skeleton className="min-h-64" />
      <Skeleton className="min-h-64" />
    </section>
  );
}
