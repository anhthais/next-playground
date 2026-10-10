import type { Metadata } from 'next';
import { CachingPage } from './_components/caching-page';

export const metadata: Metadata = {
  title: 'Caching',
  description: 'Learn cache-layer ownership and invalidation contracts in Next.js.',
};
export default function CachingRoute() {
  return <CachingPage />;
}
