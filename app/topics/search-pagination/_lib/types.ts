export type NavigationMode = 'page' | 'cursor';
export type SortKey = 'newest' | 'title';

export interface Article {
  id: string;
  title: string;
  topic: string;
  publishedAt: string;
}

export interface SearchParams {
  page: number;
  q: string;
  sort: SortKey;
}
