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
      className="grid grid-cols-[6rem_minmax(0,1fr)_auto] gap-5 rounded-2xl bg-surface p-5 shadow-[0_0.4rem_1.5rem_rgb(var(--shadow)/0.045)] max-[760px]:grid-cols-[4.5rem_minmax(0,1fr)] max-[760px]:gap-4"
    >
      <ItemMedia
        variant="image"
        className="size-24 rounded-xl bg-surface-subtle max-[760px]:size-[4.5rem]"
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
            className="size-full bg-[linear-gradient(135deg,var(--surface-subtle),var(--accent-soft))]"
            aria-hidden="true"
          />
        )}
      </ItemMedia>
      <ItemContent className="self-center gap-2 [&_a]:text-inherit [&_a]:no-underline [&_a:hover]:text-primary">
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
      <ItemActions className="grid self-stretch justify-items-end max-[760px]:col-span-full max-[760px]:w-full max-[760px]:grid-cols-[1fr_auto] max-[760px]:items-center max-[760px]:justify-items-start">
        <div
          className="grid justify-items-end gap-[0.15rem] max-[760px]:col-span-full max-[760px]:justify-items-start [&_span]:text-xs [&_span]:text-muted-foreground"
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
            className="w-13 text-center"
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
