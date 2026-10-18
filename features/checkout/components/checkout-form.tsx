'use client';

import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';

import { ActionFeedback } from '@/components/action-feedback/action-feedback';
import { Button } from '@/components/ui/button';
import { FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import { checkoutAction } from '../actions';
import type { CheckoutResult } from '../types';

export function CheckoutForm({ idempotencyKey }: { idempotencyKey: string }) {
  const [state, action, pending] = useActionState(checkoutAction, null as CheckoutResult | null);
  const router = useRouter();
  useEffect(() => {
    if (state?.status === 'success') {
      router.replace(`/checkout/success/${state.orderId}`);
    }
  }, [router, state]);
  if (state?.status === 'success') {
    return (
      <ActionFeedback
        message="Order created. Opening confirmation…"
        status="success"
      />
    );
  }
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
      <ActionFeedback
        key={`${state?.status ?? 'idle'}:${state?.message ?? ''}`}
        message={pending ? 'Placing order…' : state?.message}
        status={pending ? 'pending' : (state?.status ?? 'idle')}
      />
    </form>
  );
}
