type HeroBounds = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>;

const MAX_HALO_OFFSET = 40;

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
