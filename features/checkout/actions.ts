'use server';

import { after } from 'next/server';
import { z } from 'zod';

import { verifySession } from '@/lib/auth/dal';
import { getRequestContext } from '@/lib/observability/context';
import { withObservedOperation } from '@/lib/observability/logger';
import { recordRuntimeEvent } from '@/lib/observability/runtime-events';

import { checkoutCart } from './repository';
import type { CheckoutResult } from './types';

const schema = z.object({
  idempotencyKey: z.string().uuid(),
  shippingName: z.string().trim().min(2),
  shippingAddress: z.string().trim().min(8),
});
export async function checkoutAction(
  _state: CheckoutResult | null,
  formData: FormData,
): Promise<CheckoutResult> {
  const viewer = await verifySession();
  if (!viewer || viewer.role !== 'shopper') {
    return { status: 'failure', message: 'Choose the demo shopper before checkout.' };
  }
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      status: 'validation-error',
      message: 'Review your shipping details.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }
  const { requestId } = await getRequestContext();

  const result = await withObservedOperation(
    'checkout.completed',
    () => checkoutCart(viewer.id, parsed.data, requestId),
    { entityType: 'cart', requestId, role: viewer.role },
  );

  after(() =>
    recordRuntimeEvent({
      kind: 'request.ready',
      route: '/checkout',
      requestId,
      metadata: { outcome: result.status },
    }),
  );

  return result;
}
