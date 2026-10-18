import { Skeleton } from '@/components/ui/skeleton';

export function AccountPageSkeleton() {
  return (
    <section
      aria-busy="true"
      className="account-panel grid gap-4"
    >
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-24 w-full" />
    </section>
  );
}
