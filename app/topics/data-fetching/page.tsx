import type { Metadata } from 'next';
import { DataFetchingPage } from './_components/data-fetching-page';

export const metadata: Metadata = {
  title: 'Data Fetching',
  description: 'Learn server-first data fetching, caching, streaming, and mutation patterns in modern Next.js.',
};

export default function DataFetchingRoute() {
  return <DataFetchingPage />;
}
