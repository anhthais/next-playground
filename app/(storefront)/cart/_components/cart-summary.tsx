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
      className="cart-summary"
      aria-label="Order summary"
    >
      <Card className="acrylic-panel">
        <CardHeader>
          <Badge variant="outline">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </Badge>
          <CardTitle>Order summary</CardTitle>
          <CardDescription>Taxes and delivery are calculated during checkout.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Separator />
          <div className="cart-summary-total">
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
