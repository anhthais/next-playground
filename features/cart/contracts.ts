import { z } from 'zod';

import type { CartMutationResult } from './types';

export type CartMutationMode = 'add' | 'set' | 'remove';

export interface CartMutationInput {
  productId: string;
  quantity: number;
}

export class CartMutationInputError extends Error {
  constructor(message = 'Invalid cart request.') {
    super(message);
    this.name = 'CartMutationInputError';
  }
}

const productIdSchema = z.string().uuid();
const quantitySchema = z.number().int().min(0).max(99);

export function parseCartMutationInput(value: unknown, mode: CartMutationMode): CartMutationInput {
  const object = z
    .object({ productId: productIdSchema, quantity: quantitySchema.optional() })
    .safeParse(value);
  if (!object.success) {
    throw new CartMutationInputError();
  }

  if (mode !== 'remove' && object.data.quantity === undefined) {
    throw new CartMutationInputError('Quantity must be between 0 and 99.');
  }

  return {
    productId: object.data.productId,
    quantity: mode === 'remove' ? 0 : (object.data.quantity ?? 0),
  };
}

export function cartResultStatus(result: CartMutationResult) {
  switch (result.status) {
    case 'success':
      return 200;
    case 'validation-error':
      return 400;
    case 'conflict':
      return 409;
    case 'failure':
      return 500;
  }
}
