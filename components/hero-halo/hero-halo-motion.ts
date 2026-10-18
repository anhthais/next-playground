type HeroBounds = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>;

export function haloOffset(pointerX: number, pointerY: number, bounds: HeroBounds) {
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const x = Math.max(-12, Math.min(12, ((pointerX - centerX) / Math.max(bounds.width, 1)) * 24));
  const y = Math.max(-12, Math.min(12, ((pointerY - centerY) / Math.max(bounds.height, 1)) * 24));

  return { x, y };
}
