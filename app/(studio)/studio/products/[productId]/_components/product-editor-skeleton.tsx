import { Skeleton } from '@/components/ui/skeleton';

export function ProductEditorSkeleton() {
  return (
    <section
      aria-busy="true"
      className="studio-editor-grid"
    >
      <Skeleton className="min-h-96" />
      <Skeleton className="min-h-80" />
    </section>
  );
}
