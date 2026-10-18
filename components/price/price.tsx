export function Price({ amount, currency = 'USD' }: { amount: number; currency?: string }) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount / 100);
}
