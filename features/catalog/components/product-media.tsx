import Image from 'next/image';

import type { ProductImageModel } from '../types';

interface ProductMediaProps {
  image: ProductImageModel;
  priority?: boolean;
  sizes: string;
}

export function ProductMedia({ image, priority = false, sizes }: ProductMediaProps) {
  return (
    <Image
      alt={image.alt}
      className="h-auto w-full object-cover"
      height={image.height}
      priority={priority}
      sizes={sizes}
      src={image.path}
      width={image.width}
    />
  );
}
