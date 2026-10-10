import type { Metadata } from 'next';
import { SearchPaginationPage } from './_components/search-pagination-page';

export const metadata: Metadata = {
  title: 'Search & Pagination',
  description: 'Learn URL-driven search and production pagination contracts in Next.js.',
};

export default function SearchPaginationRoute() {
  return <SearchPaginationPage />;
}
