import Link from 'next/link';

import { buttonVariants } from '@/components/button/button-variants';
import { StatePanel } from '@/components/state-panel/state-panel';
import { searchProducts } from '@/features/catalog/cache';
import { ProductGrid } from '@/features/catalog/components/product-grid';
import { parseCatalogSearch, serializeCatalogSearch } from '@/features/catalog/search-params';

import { ProductList } from './product-list';
import { SearchPagination } from './search-pagination';
import { SearchResultFocus } from './search-result-focus';
import { SearchViewSwitch } from './search-view-switch';

type SearchParams = Record<string, string | string[] | undefined>;

export async function SearchResults({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const rawSearchParams = await searchParams;
  const search = parseCatalogSearch(rawSearchParams);
  const result = await searchProducts(search);
  const discardedCursor = rawSearchParams.cursor !== undefined && search.cursor === null;

  if (result.items.length === 0) {
    const firstPage = serializeCatalogSearch({
      ...search,
      cursor: null,
      page: 1,
      priorCursors: [],
    });
    return (
      <section
        className="grid gap-6 [&_h1]:m-0 [&_h2]:m-0 [&_p]:m-0"
        id="search-results"
        tabIndex={-1}
      >
        <SearchResultFocus
          page={search.page}
          view={search.view}
        />
        <StatePanel
          actions={
            <Link
              className={buttonVariants({ variant: 'outline' })}
              href={search.page > 1 ? `/search?${firstPage.toString()}` : '/search'}
            >
              {search.page > 1 ? 'Return to first page' : 'Reset search'}
            </Link>
          }
          description="Try a broader term, remove the category, or start a fresh search."
          title={
            search.page > 1 ? 'This page is no longer available.' : 'No products matched that view.'
          }
          tone="empty"
        />
      </section>
    );
  }

  return (
    <section
      className="grid gap-6 [&_h1]:m-0 [&_h2]:m-0 [&_p]:m-0"
      id="search-results"
      tabIndex={-1}
    >
      <SearchResultFocus
        page={search.page}
        view={search.view}
      />
      <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground max-[760px]:flex-col max-[760px]:items-start">
        <div>
          <h2>Search results</h2>
          {discardedCursor ? (
            <p>That page position was invalid, so results start at page one.</p>
          ) : null}
        </div>
        <SearchViewSwitch search={search} />
      </div>
      {search.view === 'list' ? (
        <ProductList products={result.items} />
      ) : (
        <ProductGrid products={result.items} />
      )}
      <SearchPagination
        page={result}
        search={search}
      />
    </section>
  );
}
