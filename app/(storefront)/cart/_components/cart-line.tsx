'use client';

import { MinusIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

import { Price } from '@/components/price/price';
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { Input } from '@/components/ui/input';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item';
import { Spinner } from '@/components/ui/spinner';
import {
  CartClientError,
  useRemoveCartItem,
  useSetCartItemQuantity,
} from '@/features/cart/query-client';
import type { CartLine as CartLineModel } from '@/features/cart/types';

function errorMessage(error: Error | null) {
  if (error instanceof CartClientError && error.status === 409) {
    return `Inventory changed: ${error.message}`;
  }
  return error?.message ?? 'The cart could not be updated.';
}

export function CartLine({ line }: { line: CartLineModel }) {
  const [quantity, setQuantity] = useState(line.quantity);
  const update = useSetCartItemQuantity();
  const remove = useRemoveCartItem();
  const pending = update.isPending || remove.isPending;

  const commitQuantity = (next: number) => {
    const safe = Number.isFinite(next) ? Math.max(1, Math.min(99, next)) : line.quantity;
    setQuantity(safe);
    update.mutate(
      { productId: line.productId, quantity: safe },
      {
        onSuccess: () => toast.success('Quantity updated.'),
        onError: (error) => toast.error(errorMessage(error)),
      },
    );
  };

  return (
    <Item
      variant="outline"
      className="cart-line"
    >
      <ItemMedia
        variant="image"
        className="cart-line-media"
      >
        {line.image ? (
          <Image
            src={line.image.path}
            alt={line.image.alt}
            width={line.image.width}
            height={line.image.height}
            sizes="(max-width: 640px) 72px, 96px"
          />
        ) : (
          <div
            className="cart-line-placeholder"
            aria-hidden="true"
          />
        )}
      </ItemMedia>
      <ItemContent className="cart-line-copy">
        <ItemTitle>
          <Link href={`/products/${line.slug}`}>{line.name}</Link>
        </ItemTitle>
        <ItemDescription>
          <Price
            amount={line.priceAmount}
            currency={line.currency}
          />{' '}
          each
        </ItemDescription>
        <Badge variant="secondary">{line.availableQuantity} available</Badge>
      </ItemContent>
      <ItemActions className="cart-line-actions">
        <div
          className="cart-line-total"
          aria-label="Line total"
        >
          <span>Total</span>
          <strong>
            <Price
              amount={line.priceAmount * line.quantity}
              currency={line.currency}
            />
          </strong>
        </div>
        <ButtonGroup aria-label={`Change quantity for ${line.name}`}>
          <Button
            aria-label={`Decrease ${line.name} quantity`}
            variant="outline"
            size="icon"
            isDisabled={pending || quantity <= 1}
            onPress={() => commitQuantity(quantity - 1)}
          >
            <MinusIcon />
          </Button>
          <Input
            aria-label={`${line.name} quantity`}
            className="cart-quantity"
            min={1}
            max={99}
            type="number"
            value={String(quantity)}
            disabled={pending}
            onChange={(event) => {
              const next = Number(event.currentTarget.value);
              setQuantity(Number.isFinite(next) ? next : line.quantity);
            }}
            onBlur={() => quantity !== line.quantity && commitQuantity(quantity)}
          />
          <Button
            aria-label={`Increase ${line.name} quantity`}
            variant="outline"
            size="icon"
            isDisabled={pending || quantity >= Math.min(99, line.availableQuantity)}
            onPress={() => commitQuantity(quantity + 1)}
          >
            {update.isPending ? <Spinner /> : <PlusIcon />}
          </Button>
        </ButtonGroup>
        <AlertDialogTrigger>
          <Button
            variant="ghost"
            size="sm"
            isDisabled={pending}
          >
            <Trash2Icon /> Remove
          </Button>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remove {line.name}?</AlertDialogTitle>
              <AlertDialogDescription>
                This item will be removed from your cart.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep item</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                onPress={() =>
                  remove.mutate(
                    { productId: line.productId, quantity: 0 },
                    {
                      onSuccess: () => toast.success('Item removed from cart.'),
                      onError: (error) => toast.error(errorMessage(error)),
                    },
                  )
                }
              >
                Remove item
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogTrigger>
      </ItemActions>
    </Item>
  );
}
