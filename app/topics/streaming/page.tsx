import type { Metadata } from 'next';
import { StreamingPage } from './_components/streaming-page';

export const metadata: Metadata = {
  title: 'Streaming',
  description: 'Learn how Suspense boundaries and route loading states shape progressive Next.js rendering.',
};

export default function StreamingRoute() {
  return <StreamingPage />;
}
