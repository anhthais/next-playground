import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { accountPageHref } from '@/features/account/pagination';

interface AccountListPaginationProps {
  label: string;
  page: number;
  pageSize: number;
  pathname: string;
  queryKey?: string;
  totalCount: number;
}

export function AccountListPagination({
  label,
  page,
  pageSize,
  pathname,
  queryKey = 'page',
  totalCount,
}: AccountListPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  if (totalPages <= 1) {
    return null;
  }

  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, totalCount);

  return (
    <nav
      aria-label={`${label} pages`}
      className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-sm"
    >
      <p className="m-0 text-muted-foreground">
        Showing {first}–{last} of {totalCount}
      </p>
      <div className="flex items-center gap-2">
        {page > 1 ? (
          <Link
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
            href={accountPageHref(pathname, page - 1, queryKey)}
          >
            Previous
          </Link>
        ) : null}
        <span
          aria-current="page"
          className="px-2 text-muted-foreground"
        >
          Page {page} of {totalPages}
        </span>
        {page < totalPages ? (
          <Link
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
            href={accountPageHref(pathname, page + 1, queryKey)}
          >
            Next
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
