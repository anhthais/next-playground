import { Price } from '@/components/price/price';
import type { OrderDetail as OrderDetailModel } from '@/features/orders/types';

export function OrderDetail({ order }: { order: OrderDetailModel }) {
  return (
    <section className="grid gap-3">
      <h1>Order {order.id.slice(0, 8)}</h1>
      {order.items.map((item) => (
        <p key={item.id}>
          {item.productName} × {item.quantity} —{' '}
          <Price
            amount={item.unitAmount}
            currency={item.currency}
          />
        </p>
      ))}
      <strong>
        <Price
          amount={order.totalAmount}
          currency={order.currency}
        />
      </strong>
    </section>
  );
}
