import type { Metadata } from 'next';
import { ImageFontOptimizationPage } from './_components/image-font-optimization-page';

export const metadata: Metadata = {
  title: 'Image & Font Optimization',
  description:
    'Learn responsive image delivery, layout stability, preload decisions, and font optimization in modern Next.js.',
};

export default function ImageFontOptimizationRoute() {
  return <ImageFontOptimizationPage />;
}
