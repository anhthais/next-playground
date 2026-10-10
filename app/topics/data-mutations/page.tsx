import type { Metadata } from 'next';
import { DataMutationsPage } from './_components/data-mutations-page';

export const metadata: Metadata = {
  title: 'Data Mutations',
  description: 'Learn safe, recoverable server-side writes in modern Next.js.',
};

export default function DataMutationsRoute() {
  return <DataMutationsPage />;
}
