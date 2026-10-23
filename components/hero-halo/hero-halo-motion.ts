type HeroBounds = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>;

const MAX_HALO_OFFSET = 40;
const BUBBLE_PUSH_RADIUS = 160;
const MAX_BUBBLE_PUSH = 44;

export function haloOffset(pointerX: number, pointerY: number, bounds: HeroBounds) {
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const x = Math.max(
    -MAX_HALO_OFFSET,
    Math.min(
      MAX_HALO_OFFSET,
      ((pointerX - centerX) / Math.max(bounds.width, 1)) * MAX_HALO_OFFSET * 2,
    ),
  );
  const y = Math.max(
    -MAX_HALO_OFFSET,
    Math.min(
      MAX_HALO_OFFSET,
      ((pointerY - centerY) / Math.max(bounds.height, 1)) * MAX_HALO_OFFSET * 2,
    ),
  );

  return { x, y };
}

export function bubbleOffset(pointerX: number, pointerY: number, bubbleX: number, bubbleY: number) {
  const dx = bubbleX - pointerX;
  const dy = bubbleY - pointerY;
  const distance = Math.hypot(dx, dy);

  if (distance >= BUBBLE_PUSH_RADIUS) {
    return { x: 0, y: 0 };
  }

  const influence = (BUBBLE_PUSH_RADIUS - distance) / BUBBLE_PUSH_RADIUS;
  const strength = influence ** 1.6;
  const push = strength * MAX_BUBBLE_PUSH;
  const swirl = strength * 11;
  const directionX = distance === 0 ? 0 : dx / distance;
  const directionY = distance === 0 ? -1 : dy / distance;

  return {
    x: directionX * push - directionY * swirl,
    y: directionY * push + directionX * swirl,
  };
}
