import { Skeleton } from '@/components/ui/skeleton';

export function ProductEditorSkeleton() {
  return (
    <section
      aria-busy="true"
      className="grid grid-cols-2 gap-6 max-[760px]:grid-cols-1"
    >
      <Skeleton className="min-h-96" />
      <Skeleton className="min-h-80" />
    </section>
  );
}
