export interface CheckoutInput {
  idempotencyKey: string;
  shippingName: string;
  shippingAddress: string;
}
export type CheckoutResult =
  | { status: 'success'; orderId: string }
  | {
      status: 'validation-error' | 'stock-conflict' | 'idempotency-conflict' | 'failure';
      message: string;
      fieldErrors?: Record<string, string[]>;
    };
