export interface CartLine {
  id: string;
  productId: string;
  slug: string;
  name: string;
  priceAmount: number;
  currency: string;
  quantity: number;
  availableQuantity: number;
  image: { path: string; alt: string; width: number; height: number } | null;
}

export interface CartView {
  id: string;
  lines: readonly CartLine[];
  totalAmount: number;
  currency: string;
}
export interface CartActionState {
  status: 'idle' | 'success' | 'validation-error' | 'conflict' | 'failure';
  message?: string;
  cart?: CartView;
  fieldErrors?: Record<string, string[]>;
}
export type CartMutationResult = Omit<CartActionState, 'status'> & {
  status: Exclude<CartActionState['status'], 'idle'>;
};
export const initialCartActionState: CartActionState = { status: 'idle' };
