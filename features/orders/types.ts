export interface OrderSummary {
  id: string;
  totalAmount: number;
  currency: string;
  createdAt: Date;
}
export interface OrderDetail extends OrderSummary {
  shippingName: string;
  shippingAddress: string;
  items: readonly {
    id: string;
    productName: string;
    unitAmount: number;
    currency: string;
    quantity: number;
  }[];
}
