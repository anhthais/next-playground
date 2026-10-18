import { catalogPageSize, type CatalogSearch } from './types';

export function nextPageSearch(search: CatalogSearch, cursor: string): CatalogSearch {
  return {
    ...search,
    cursor,
    page: search.page + 1,
    priorCursors: [...search.priorCursors, search.cursor ?? ''].slice(-32),
  };
}

export function previousPageSearch(search: CatalogSearch): CatalogSearch | null {
  const previous = search.priorCursors.at(-1);
  if (previous === undefined) {
    return null;
  }
  return {
    ...search,
    cursor: previous || null,
    page: search.page - 1,
    priorCursors: search.priorCursors.slice(0, -1),
  };
}

export function visibleRange(page: number, count: number, total: number) {
  if (count === 0) {
    return { first: 0, last: 0 };
  }
  const first = (page - 1) * catalogPageSize + 1;
  return { first, last: Math.min(total, first + count - 1) };
}
