'use client';

import { useMemo, useState } from 'react';
import { InteractiveNotebook } from '@/components/ui/interactive-notebook';
import { articles } from '../_lib/dataset';
import { searchArticles, toSearchHref } from '../_lib/search-params';
import type { NavigationMode, SearchParams, SortKey } from '../_lib/types';

const pageSize = 5;

export function SearchContractLab() {
  const [draft, setDraft] = useState('');
  const [params, setParams] = useState<SearchParams>({
    page: 1,
    q: '',
    sort: 'newest',
  });
  const [mode, setMode] = useState<NavigationMode>('page');
  const [hasInsert, setHasInsert] = useState(false);
  const source = useMemo(
    () =>
      hasInsert
        ? [
            {
              id: 'breaking-note',
              title: 'Rendering field note 00',
              topic: 'Architecture',
              publishedAt: '2026-12-01',
            },
            ...articles,
          ]
        : articles,
    [hasInsert],
  );
  const results = searchArticles(source, params);
  const start = mode === 'page' ? (params.page - 1) * pageSize : 0;
  const visible = results.slice(start, start + pageSize);
  const href = toSearchHref(params);

  function apply() {
    setParams((current) => ({
      ...current,
      page: 1,
      q: draft.trim().slice(0, 60),
    }));
  }

  return (
    <InteractiveNotebook
      description="Change a query contract, then observe its normalized URL and how offset windows differ from an opaque forward cursor after data changes."
      heading="Make result state inspectable."
      id="search-contract-lab"
      label="Search contract lab"
    >
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-4">
          <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-workbench-faint">
            Query
            <input
              className="mt-2 w-full rounded-lg border border-workbench-line bg-workbench-surface px-3 py-2 font-sans text-sm normal-case text-workbench-ink outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-accent"
              onChange={(event) => setDraft(event.target.value)}
              value={draft}
            />
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['newest', 'title'] as const).map((sort) => (
              <button
                aria-pressed={params.sort === sort}
                className="rounded-lg border border-workbench-line px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
                key={sort}
                onClick={() =>
                  setParams((current) => ({
                    ...current,
                    page: 1,
                    sort: sort as SortKey,
                  }))
                }
                type="button"
              >
                {sort}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(['page', 'cursor'] as const).map((value) => (
              <button
                aria-pressed={mode === value}
                className="rounded-lg border border-workbench-line px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
                key={value}
                onClick={() => setMode(value)}
                type="button"
              >
                {value}
              </button>
            ))}
          </div>
          <button
            className="w-fit rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground focus-visible:outline-2 focus-visible:outline-accent"
            onClick={apply}
            type="button"
          >
            Apply URL state
          </button>
          <label className="flex gap-3 text-sm text-workbench-muted">
            <input checked={hasInsert} onChange={(event) => setHasInsert(event.target.checked)} type="checkbox" />
            Insert a newer record
          </label>
        </div>
        <div className="min-w-0 rounded-xl border border-workbench-line bg-workbench-surface p-4">
          <p aria-live="polite" className="font-mono text-[11px] leading-5 text-accent">
            {results.length} results · {mode === 'page' ? `page ${params.page}` : 'cursor: opaque-forward'} · {href}
          </p>
          <ol className="mt-4 divide-y divide-workbench-line">
            {visible.map((article) => (
              <li className="py-3" key={article.id}>
                <strong className="text-sm">{article.title}</strong>
                <span className="ml-2 font-mono text-[10px] text-workbench-faint">{article.topic}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              className="rounded-lg border border-workbench-line px-3 py-2 text-sm disabled:opacity-40"
              disabled={mode === 'page' && params.page === 1}
              onClick={() =>
                setParams((current) => ({
                  ...current,
                  page: Math.max(1, current.page - 1),
                }))
              }
              type="button"
            >
              Previous
            </button>
            <button
              className="rounded-lg border border-workbench-line px-3 py-2 text-sm disabled:opacity-40"
              disabled={visible.length < pageSize}
              onClick={() => setParams((current) => ({ ...current, page: current.page + 1 }))}
              type="button"
            >
              {mode === 'page' ? 'Next page' : 'Next cursor'}
            </button>
          </div>
        </div>
      </div>
    </InteractiveNotebook>
  );
}
