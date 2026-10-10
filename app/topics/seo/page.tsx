import type { Metadata } from 'next';
import { SeoPage } from './_components/seo-page';

export const metadata: Metadata = {
  title: 'SEO',
  description: 'Learn production metadata, canonical URL, indexability, and structured data contracts in Next.js.',
};

export default function SeoRoute() {
  return <SeoPage />;
}
