import { Price } from '@/components/price/price';
import type { OrderDetail as OrderDetailModel } from '@/features/orders/types';

export function OrderDetail({ order }: { order: OrderDetailModel }) {
  return (
    <section className="grid gap-3">
      <h1>Order {order.id.slice(0, 8)}</h1>
      <dl className="grid gap-2 rounded-xl border bg-surface p-4 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-5">
        <dt className="text-muted-foreground">Placed</dt>
        <dd className="m-0">
          <time dateTime={order.createdAt.toISOString()}>{order.createdAt.toLocaleString()}</time>
        </dd>
        <dt className="text-muted-foreground">Ship to</dt>
        <dd className="m-0 whitespace-pre-wrap">
          {order.shippingName}
          <br />
          {order.shippingAddress}
        </dd>
      </dl>
      <section
        aria-labelledby="order-items-heading"
        className="grid gap-3"
      >
        <h2
          className="m-0 text-lg"
          id="order-items-heading"
        >
          Items
        </h2>
        <ul className="m-0 grid list-none gap-3 p-0">
          {order.items.map((item) => (
            <li
              className="status-message flex flex-wrap items-center justify-between gap-2"
              key={item.id}
            >
              <span>
                {item.productName} × {item.quantity}
              </span>
              <Price
                amount={item.unitAmount * item.quantity}
                currency={item.currency}
              />
            </li>
          ))}
        </ul>
      </section>
      <div className="flex items-center justify-between border-t pt-4">
        <strong>Total</strong>
        <strong>
          <Price
            amount={order.totalAmount}
            currency={order.currency}
          />
        </strong>
      </div>
    </section>
  );
}
