'use client';

import { ShoppingBagIcon } from 'lucide-react';

import { LinkButton } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { ItemGroup } from '@/components/ui/item';
import { useCart } from '@/features/cart/query-client';
import type { CartView as CartViewModel } from '@/features/cart/types';

import { CartLine } from './cart-line';
import { CartSummary } from './cart-summary';

export function CartView({ initialCart }: { initialCart: CartViewModel }) {
  const { data } = useCart(initialCart);
  const cart = data ?? initialCart;

  if (!cart.lines.length) {
    return (
      <Empty className="min-h-96 border-[color-mix(in_srgb,var(--line)_78%,transparent)] bg-[color-mix(in_srgb,var(--acrylic-surface)_88%,transparent)] shadow-[0_1.25rem_3rem_rgb(var(--shadow)/0.08)] backdrop-blur-[1.25rem] backdrop-saturate-125 [@media(prefers-reduced-transparency:reduce)]:bg-surface [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none supports-[not_(backdrop-filter:blur(1px))]:bg-surface">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ShoppingBagIcon />
          </EmptyMedia>
          <EmptyTitle>Your cart is ready for something useful.</EmptyTitle>
          <EmptyDescription>
            Explore the catalog and add a product to begin checkout.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <LinkButton href="/search">Browse products</LinkButton>
        </EmptyContent>
      </Empty>
    );
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] items-start gap-[clamp(1.25rem,4vw,3rem)] max-[760px]:grid-cols-1">
      <ItemGroup
        className="min-w-0"
        aria-label="Cart items"
      >
        {cart.lines.map((line) => (
          <CartLine
            key={`${line.id}:${line.quantity}`}
            line={line}
          />
        ))}
      </ItemGroup>
      <CartSummary cart={cart} />
    </div>
  );
}
