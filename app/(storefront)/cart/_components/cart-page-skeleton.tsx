import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function CartPageSkeleton() {
  return (
    <main
      className="page-content"
      aria-label="Loading cart"
    >
      <div className="cart-heading">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-14 w-56 max-w-full" />
      </div>
      <div className="cart-layout">
        <div className="cart-lines">
          {[0, 1].map((item) => (
            <Card
              className="cart-line"
              key={item}
            >
              <Skeleton className="size-24 rounded-xl" />
              <CardContent className="grid flex-1 gap-3 p-0">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-8 w-40" />
              </CardContent>
            </Card>
          ))}
        </div>
        <aside className="cart-summary">
          <Card className="acrylic-panel">
            <CardHeader className="gap-3">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-7 w-40" />
              <Skeleton className="h-4 w-full" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}
