import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function CartPageSkeleton() {
  return (
    <main
      className="page-content"
      aria-label="Loading cart"
    >
      <div className="grid max-w-[44rem] gap-3 [&_h1]:m-0 [&_h1]:text-[clamp(2.6rem,6vw,5rem)] [&_h1]:leading-[0.95] [&_h1]:tracking-[-0.06em] [&_p]:m-0 [&>p:last-child]:leading-relaxed [&>p:last-child]:text-muted-foreground">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-14 w-56 max-w-full" />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] items-start gap-[clamp(1.25rem,4vw,3rem)] max-[760px]:grid-cols-1">
        <div className="min-w-0">
          {[0, 1].map((item) => (
            <Card
              className="grid grid-cols-[6rem_minmax(0,1fr)_auto] gap-5 rounded-2xl bg-surface p-5 shadow-[0_0.4rem_1.5rem_rgb(var(--shadow)/0.045)] max-[760px]:grid-cols-[4.5rem_minmax(0,1fr)] max-[760px]:gap-4"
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
        <aside className="sticky top-26 max-[760px]:static">
          <Card className="border-[color-mix(in_srgb,var(--line)_78%,transparent)] bg-[color-mix(in_srgb,var(--acrylic-surface)_88%,transparent)] shadow-[0_1.25rem_3rem_rgb(var(--shadow)/0.08)] backdrop-blur-[1.25rem] backdrop-saturate-125 [@media(prefers-reduced-transparency:reduce)]:bg-surface [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none supports-[not_(backdrop-filter:blur(1px))]:bg-surface">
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
