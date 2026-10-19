import { Price } from '@/components/price/price';
import type { CartView } from '@/features/cart/types';

export function CheckoutSummary({ cart }: { cart: CartView }) {
  return (
    <section className="status-message">
      <h2>Order summary</h2>
      {cart.lines.map((line) => (
        <p key={line.id}>
          {line.name} × {line.quantity}
        </p>
      ))}
      <strong>
        <Price
          amount={cart.totalAmount}
          currency={cart.currency}
        />
      </strong>
    </section>
  );
}
