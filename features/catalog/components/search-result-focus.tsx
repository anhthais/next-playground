'use client';

import { useEffect } from 'react';

export function SearchResultFocus({ page, view }: { page: number; view: string }) {
  useEffect(() => {
    if (window.location.hash === '#search-results') {
      document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [page, view]);

  return null;
}
