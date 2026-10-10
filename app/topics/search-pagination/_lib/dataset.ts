import type { Article } from './types';

export const articles: readonly Article[] = Array.from({ length: 36 }, (_, index) => ({
  id: `article-${String(index + 1).padStart(2, '0')}`,
  title:
    ['Rendering', 'Caching', 'Routing', 'Testing', 'Security', 'Observability'][index % 6] + ` field note ${index + 1}`,
  topic: ['Architecture', 'Performance', 'DX'][index % 3],
  publishedAt: `2026-0${(index % 9) + 1}-${String((index % 27) + 1).padStart(2, '0')}`,
}));
