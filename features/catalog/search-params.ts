import { type CatalogSearch, type CatalogSort, catalogSorts, type CatalogView } from './types';

const defaultSort: CatalogSort = 'featured';
const maximumQueryLength = 80;
const maximumCursorLength = 256;
const maximumPositionLength = 4096;
const maximumHistoryLength = 32;
const cursorPattern = /^[A-Za-z0-9_-]+$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type SearchParamInput = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function normalizeQuery(value: string | undefined): string {
  return (value ?? '').trim().replace(/\s+/g, ' ').slice(0, maximumQueryLength);
}

function normalizeCategory(value: string | undefined): string | null {
  const category = (value ?? '').trim().toLowerCase();

  return slugPattern.test(category) ? category : null;
}

function normalizeSort(value: string | undefined): CatalogSort {
  return catalogSorts.includes(value as CatalogSort) ? (value as CatalogSort) : defaultSort;
}

function normalizeCursor(value: string | undefined, sort: CatalogSort): string | null {
  const cursor = (value ?? '').trim();
  if (!cursor || cursor.length > maximumCursorLength || !cursorPattern.test(cursor)) {
    return null;
  }
  try {
    const payload: unknown = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8'));
    if (!payload || typeof payload !== 'object') {
      return null;
    }
    const { id, value } = payload as Record<string, unknown>;
    if (typeof id !== 'string' || !id) {
      return null;
    }
    if (sort === 'price-asc' || sort === 'price-desc') {
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        return null;
      }
    } else if (typeof value !== 'string' || Number.isNaN(new Date(value).getTime())) {
      return null;
    }
    return cursor;
  } catch {
    return null;
  }
}

function scopeFor(search: Pick<CatalogSearch, 'q' | 'category' | 'sort' | 'view'>): string {
  return JSON.stringify([search.q, search.category, search.sort, search.view]);
}

function decodePosition(
  token: string,
  scope: string,
  sort: CatalogSort,
): Pick<CatalogSearch, 'page' | 'priorCursors'> | null {
  if (!token || token.length > maximumPositionLength || !cursorPattern.test(token)) {
    return null;
  }
  try {
    const data: unknown = JSON.parse(Buffer.from(token, 'base64url').toString('utf8'));
    if (!data || typeof data !== 'object') {
      return null;
    }
    const position = data as Record<string, unknown>;
    if (position.v !== 1 || position.scope !== scope) {
      return null;
    }
    if (
      !Number.isSafeInteger(position.page) ||
      (position.page as number) < 2 ||
      (position.page as number) > 100000
    ) {
      return null;
    }
    if (
      !Array.isArray(position.prior) ||
      position.prior.length < 1 ||
      position.prior.length > maximumHistoryLength
    ) {
      return null;
    }
    if (
      !position.prior.every(
        (cursor: unknown) =>
          typeof cursor === 'string' && (cursor === '' || normalizeCursor(cursor, sort) === cursor),
      )
    ) {
      return null;
    }
    return { page: position.page as number, priorCursors: position.prior as string[] };
  } catch {
    return null;
  }
}

export function parseCatalogSearch(input: SearchParamInput): CatalogSearch {
  const base = {
    q: normalizeQuery(firstValue(input.q)),
    category: normalizeCategory(firstValue(input.category)),
    sort: normalizeSort(firstValue(input.sort)),
    view: (firstValue(input.view) === 'grid' ? 'grid' : 'list') as CatalogView,
  };
  const cursor = normalizeCursor(firstValue(input.cursor), base.sort);
  const positionToken = firstValue(input.position);
  if (cursor && positionToken === undefined) {
    return { ...base, cursor, page: 2, priorCursors: [''] };
  }
  const position =
    cursor && positionToken ? decodePosition(positionToken, scopeFor(base), base.sort) : null;
  return position
    ? { ...base, cursor, ...position }
    : { ...base, cursor: null, page: 1, priorCursors: [] };
}

export function serializeCatalogSearch(input: CatalogSearch): URLSearchParams {
  const parameters = new URLSearchParams();

  if (input.q) {
    parameters.set('q', input.q);
  }
  if (input.category) {
    parameters.set('category', input.category);
  }
  if (input.sort !== defaultSort) {
    parameters.set('sort', input.sort);
  }
  if (input.view === 'grid') {
    parameters.set('view', 'grid');
  }
  if (input.cursor) {
    parameters.set('cursor', input.cursor);
    const prior = input.priorCursors.slice(-maximumHistoryLength);
    parameters.set(
      'position',
      Buffer.from(
        JSON.stringify({
          v: 1,
          scope: scopeFor(input),
          page: input.page,
          prior,
        }),
      ).toString('base64url'),
    );
  }

  return parameters;
}
