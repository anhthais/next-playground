'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { CartMutationSequence, removeOptimisticLine, setOptimisticQuantity } from './cart-cache';
import type { CartMutationInput } from './contracts';
import type { CartView } from './types';

export const cartQueryKey = ['cart'] as const;

export class CartClientError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'CartClientError';
  }
}

interface CartMutationResponse {
  status: string;
  message?: string;
  cart?: CartView;
}

function isCartView(value: unknown): value is CartView {
  return Boolean(
    value &&
    typeof value === 'object' &&
    'id' in value &&
    'lines' in value &&
    Array.isArray(value.lines),
  );
}

export async function requestCart(
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  input?: CartMutationInput,
  fetcher: typeof fetch = fetch,
): Promise<CartView> {
  let response: Response;
  try {
    response = await fetcher('/api/cart', {
      method,
      headers: input ? { 'content-type': 'application/json' } : undefined,
      body: input ? JSON.stringify(input) : undefined,
    });
  } catch {
    throw new CartClientError('Unable to reach the cart service.', 0);
  }

  let payload: CartMutationResponse | CartView | null = null;
  try {
    payload = (await response.json()) as CartMutationResponse | CartView;
  } catch {}

  if (!response.ok) {
    const message = payload && 'message' in payload ? payload.message : undefined;
    throw new CartClientError(message ?? 'Cart request failed.', response.status);
  }
  if (isCartView(payload)) {
    return payload;
  }
  if (payload?.cart && isCartView(payload.cart)) {
    return payload.cart;
  }
  throw new CartClientError('Cart service returned an invalid response.', response.status);
}

const sequence = new CartMutationSequence();
const CART_SEQUENCE_KEY = 'cart';

export function useCart(initialData?: CartView) {
  return useQuery({
    queryKey: cartQueryKey,
    queryFn: () => requestCart('GET'),
    initialData,
  });
}

export function useAddCartItem() {
  const queryClient = useQueryClient();
  return useMutation<CartView, CartClientError, CartMutationInput, { version: number }>({
    mutationFn: (input: CartMutationInput) => requestCart('POST', input),
    onMutate: () => ({ version: sequence.begin(CART_SEQUENCE_KEY) }),
    onSuccess: (cart, _input, context) => {
      if (sequence.isLatest(CART_SEQUENCE_KEY, context.version)) {
        queryClient.setQueryData(cartQueryKey, cart);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
  });
}

interface OptimisticContext {
  previous?: CartView;
  productId: string;
  version: number;
}

function useOptimisticCartMutation(method: 'PATCH' | 'DELETE') {
  const queryClient = useQueryClient();
  return useMutation<CartView, CartClientError, CartMutationInput, OptimisticContext>({
    mutationFn: (input) => requestCart(method, input),
    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: cartQueryKey });
      const previous = queryClient.getQueryData<CartView>(cartQueryKey);
      const version = sequence.begin(CART_SEQUENCE_KEY);
      if (previous) {
        queryClient.setQueryData(
          cartQueryKey,
          method === 'DELETE'
            ? removeOptimisticLine(previous, input.productId)
            : setOptimisticQuantity(previous, input.productId, input.quantity),
        );
      }
      return { previous, productId: input.productId, version };
    },
    onError: (_error, _input, context) => {
      if (context?.previous && sequence.isLatest(CART_SEQUENCE_KEY, context.version)) {
        queryClient.setQueryData(cartQueryKey, context.previous);
      }
    },
    onSuccess: (cart, _input, context) => {
      if (context && sequence.isLatest(CART_SEQUENCE_KEY, context.version)) {
        queryClient.setQueryData(cartQueryKey, cart);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
  });
}

export function useSetCartItemQuantity() {
  return useOptimisticCartMutation('PATCH');
}

export function useRemoveCartItem() {
  return useOptimisticCartMutation('DELETE');
}
