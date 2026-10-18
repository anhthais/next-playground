import { Skeleton } from '@/components/ui/skeleton';

export function CheckoutPageSkeleton() {
  return (
    <section
      aria-busy="true"
      className="checkout-layout"
    >
      <div className="grid gap-4">
        <Skeleton className="h-10 w-52" />
        <Skeleton className="min-h-80" />
      </div>
      <Skeleton className="min-h-80" />
    </section>
  );
}
