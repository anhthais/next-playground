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
      <Empty className="cart-empty acrylic-panel">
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
    <div className="cart-layout">
      <ItemGroup
        className="cart-lines"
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
