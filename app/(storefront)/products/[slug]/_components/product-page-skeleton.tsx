import { Skeleton } from '@/components/ui/skeleton';

export function ProductPageSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading product"
      className="grid grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] gap-[clamp(1.5rem,5vw,4rem)] max-[760px]:grid-cols-1"
    >
      <Skeleton className="min-h-[28rem]" />
      <div className="grid content-start gap-5">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-16 w-4/5" />
        <Skeleton className="h-8 w-28" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-36" />
      </div>
    </section>
  );
}
