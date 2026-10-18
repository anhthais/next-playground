'use client';

import { ShoppingBagIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { CartClientError, useAddCartItem } from '@/features/cart/query-client';

export function AddToCartForm({ productId, disabled }: { productId: string; disabled: boolean }) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const add = useAddCartItem();
  const error = add.error instanceof CartClientError ? add.error : null;

  return (
    <div className="grid gap-3">
      <form
        className="flex flex-wrap items-center gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          add.mutate(
            { productId, quantity },
            {
              onSuccess: () =>
                toast.success('Added to cart.', {
                  action: {
                    label: 'View cart',
                    onClick: () => {
                      router.push('/cart');
                    },
                  },
                }),
              onError: (failure) => toast.error(failure.message),
            },
          );
        }}
      >
        <ButtonGroup aria-label="Cart quantity">
          <Input
            aria-label="Quantity"
            className="w-20"
            min={1}
            max={99}
            type="number"
            value={String(quantity)}
            disabled={disabled || add.isPending}
            onChange={(event) =>
              setQuantity(Math.max(1, Math.min(99, Number(event.currentTarget.value))))
            }
          />
          <Button
            type="submit"
            isDisabled={disabled || add.isPending}
          >
            {add.isPending ? <Spinner /> : <ShoppingBagIcon />}
            {disabled ? 'Sold out' : add.isPending ? 'Adding…' : 'Add to cart'}
          </Button>
        </ButtonGroup>
      </form>
      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Could not add this item</AlertTitle>
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      ) : null}
    </div>
  );
}
