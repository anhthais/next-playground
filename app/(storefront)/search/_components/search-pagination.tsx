import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { Pagination, PaginationContent, PaginationItem } from '@/components/ui/pagination';
import {
  nextPageSearch,
  previousPageSearch,
  visibleRange,
} from '@/features/catalog/pagination-state';
import { serializeCatalogSearch } from '@/features/catalog/search-params';
import type { CatalogPage, CatalogSearch } from '@/features/catalog/types';

function href(search: CatalogSearch) {
  return `/search?${serializeCatalogSearch(search).toString()}#search-results`;
}

export function SearchPagination({ search, page }: { search: CatalogSearch; page: CatalogPage }) {
  const previous = previousPageSearch(search);
  const next = page.nextCursor ? nextPageSearch(search, page.nextCursor) : null;
  const range = visibleRange(search.page, page.items.length, page.totalCount);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-sm text-muted-foreground [&_p]:m-0 [&_[aria-disabled=true]]:opacity-50">
      <p>
        Showing {range.first}–{range.last} of {page.totalCount} products
      </p>
      <Pagination
        aria-label="Search results pages"
        className="justify-start"
      >
        <PaginationContent className="flex-wrap gap-2">
          {search.page > 1 ? (
            <PaginationItem>
              <Link
                className={buttonVariants({ variant: 'outline' })}
                href={href({ ...search, cursor: null, page: 1, priorCursors: [] })}
              >
                First
              </Link>
            </PaginationItem>
          ) : null}
          {previous ? (
            <PaginationItem>
              <Link
                className={buttonVariants({ variant: 'outline' })}
                href={href(previous)}
              >
                Previous
              </Link>
            </PaginationItem>
          ) : (
            <PaginationItem>
              <span
                aria-disabled="true"
                className={buttonVariants({ variant: 'outline' })}
              >
                Previous
              </span>
            </PaginationItem>
          )}
          <PaginationItem>
            <span
              aria-current="page"
              className={buttonVariants({ variant: 'secondary' })}
            >
              Page {search.page}
            </span>
          </PaginationItem>
          {next ? (
            <PaginationItem>
              <Link
                className={buttonVariants({ variant: 'outline' })}
                href={href(next)}
              >
                Next
              </Link>
            </PaginationItem>
          ) : (
            <PaginationItem>
              <span
                aria-disabled="true"
                className={buttonVariants({ variant: 'outline' })}
              >
                Next
              </span>
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
    </div>
  );
}
