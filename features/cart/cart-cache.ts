import type { CartView } from './types';

function total(lines: CartView['lines']) {
  return lines.reduce((sum, line) => sum + line.priceAmount * line.quantity, 0);
}

export function setOptimisticQuantity(
  cart: CartView,
  productId: string,
  quantity: number,
): CartView {
  if (!cart.lines.some((line) => line.productId === productId)) {
    return cart;
  }
  const lines = cart.lines
    .map((line) => (line.productId === productId ? { ...line, quantity } : line))
    .filter((line) => line.quantity > 0);
  return { ...cart, lines, totalAmount: total(lines) };
}

export function removeOptimisticLine(cart: CartView, productId: string): CartView {
  return setOptimisticQuantity(cart, productId, 0);
}

export class CartMutationSequence {
  private readonly versions = new Map<string, number>();

  begin(productId: string) {
    const version = (this.versions.get(productId) ?? 0) + 1;
    this.versions.set(productId, version);
    return version;
  }

  isLatest(productId: string, version: number) {
    return this.versions.get(productId) === version;
  }
}
