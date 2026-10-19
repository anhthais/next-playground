'use client';

import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';

import { useActionToast } from '@/components/action-toast/use-action-toast';
import { Button } from '@/components/ui/button';
import { FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { checkoutAction } from '@/features/checkout/actions';
import type { CheckoutResult } from '@/features/checkout/types';

export function CheckoutForm({ idempotencyKey }: { idempotencyKey: string }) {
  const [state, action, pending] = useActionState(checkoutAction, null as CheckoutResult | null);
  const router = useRouter();
  useActionToast({
    id: 'checkout',
    pending,
    status: state?.status,
    message: state && 'message' in state ? state.message : undefined,
    pendingMessage: 'Placing order…',
    successMessage: 'Order created. Opening confirmation…',
  });
  useEffect(() => {
    if (state?.status === 'success') {
      router.replace(`/checkout/success/${state.orderId}`);
    }
  }, [router, state]);
  return (
    <form
      action={action}
      className="grid gap-3"
    >
      <input
        name="idempotencyKey"
        type="hidden"
        value={idempotencyKey}
      />
      <Label className="grid gap-2">
        Name
        <Input
          aria-invalid={Boolean(
            state?.status === 'validation-error' && state.fieldErrors?.shippingName,
          )}
          name="shippingName"
          required
        />
        {state?.status === 'validation-error' &&
          state.fieldErrors?.shippingName?.map((error) => (
            <FieldError key={error}>{error}</FieldError>
          ))}
      </Label>
      <Label className="grid gap-2">
        Shipping address
        <Textarea
          aria-invalid={Boolean(
            state?.status === 'validation-error' && state.fieldErrors?.shippingAddress,
          )}
          name="shippingAddress"
          required
        />
        {state?.status === 'validation-error' &&
          state.fieldErrors?.shippingAddress?.map((error) => (
            <FieldError key={error}>{error}</FieldError>
          ))}
      </Label>
      <Button
        variant="default"
        isDisabled={pending}
        type="submit"
      >
        {pending ? 'Placing order…' : 'Place order'}
      </Button>
    </form>
  );
}
