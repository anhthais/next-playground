import { LockKeyholeIcon } from 'lucide-react';

import { Price } from '@/components/price/price';
import { Badge } from '@/components/ui/badge';
import { LinkButton } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { CartView } from '@/features/cart/types';

export function CartSummary({ cart }: { cart: CartView }) {
  const itemCount = cart.lines.reduce((sum, line) => sum + line.quantity, 0);
  return (
    <aside
      className="sticky top-26 max-[760px]:static"
      aria-label="Order summary"
    >
      <Card className="border-[color-mix(in_srgb,var(--line)_78%,transparent)] bg-[color-mix(in_srgb,var(--acrylic-surface)_88%,transparent)] shadow-[0_1.25rem_3rem_rgb(var(--shadow)/0.08)] backdrop-blur-[1.25rem] backdrop-saturate-125 [@media(prefers-reduced-transparency:reduce)]:bg-surface [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none supports-[not_(backdrop-filter:blur(1px))]:bg-surface">
        <CardHeader>
          <Badge variant="outline">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </Badge>
          <CardTitle>Order summary</CardTitle>
          <CardDescription>Taxes and delivery are calculated during checkout.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Separator />
          <div className="flex items-baseline justify-between gap-4 text-base [&_strong]:text-[1.35rem]">
            <span>Subtotal</span>
            <strong>
              <Price
                amount={cart.totalAmount}
                currency={cart.currency}
              />
            </strong>
          </div>
        </CardContent>
        <CardFooter>
          <LinkButton
            href="/checkout"
            className="w-full"
          >
            <LockKeyholeIcon /> Continue to checkout
          </LinkButton>
        </CardFooter>
      </Card>
    </aside>
  );
}
