import type { Article, SearchParams, SortKey } from './types';

const MAX_QUERY_LENGTH = 60;

export function normalizeSearchParams(input: Record<string, string | undefined>): SearchParams {
  const rawPage = Number(input.page);
  const sort: SortKey = input.sort === 'title' ? 'title' : 'newest';

  return {
    page: Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1,
    q: (input.q ?? '').trim().slice(0, MAX_QUERY_LENGTH),
    sort,
  };
}

export function searchArticles(source: readonly Article[], params: SearchParams) {
  const query = params.q.toLowerCase();
  const matching = source.filter((article) => `${article.title} ${article.topic}`.toLowerCase().includes(query));

  return matching.toSorted((left, right) => {
    if (params.sort === 'title') {
      return left.title.localeCompare(right.title) || left.id.localeCompare(right.id);
    }

    return right.publishedAt.localeCompare(left.publishedAt) || right.id.localeCompare(left.id);
  });
}

export function toSearchHref(params: SearchParams) {
  const query = new URLSearchParams();
  if (params.q) query.set('q', params.q);
  if (params.sort !== 'newest') query.set('sort', params.sort);
  if (params.page > 1) query.set('page', String(params.page));
  const value = query.toString();
  return value ? `/topics/search-pagination?${value}` : '/topics/search-pagination';
}
