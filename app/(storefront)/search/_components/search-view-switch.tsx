import Link from 'next/link';

import { serializeCatalogSearch } from '@/features/catalog/search-params';
import type { CatalogSearch, CatalogView } from '@/features/catalog/types';
import { cn } from '@/lib/utils';

export function SearchViewSwitch({ search }: { search: CatalogSearch }) {
  return (
    <nav aria-label="Results view">
      <div
        aria-label="Results view"
        className="inline-flex h-9 items-center rounded-lg bg-muted p-1 text-muted-foreground"
        role="group"
      >
        {(['list', 'grid'] as const).map((view: CatalogView) => {
          const parameters = serializeCatalogSearch({
            ...search,
            view,
            cursor: null,
            page: 1,
            priorCursors: [],
          });
          const isActive = search.view === view;

          return (
            <Link
              aria-current={isActive ? 'true' : undefined}
              className={cn(
                'inline-flex items-center justify-center rounded-md px-3 py-1 text-xs font-medium transition-all',
                isActive ? 'bg-background text-foreground shadow-sm' : 'hover:text-foreground',
              )}
              href={`/search?${parameters.toString()}#search-results`}
              key={view}
            >
              {view === 'list' ? 'List' : 'Grid'}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
