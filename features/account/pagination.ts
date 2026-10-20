export type AccountSearchParams = Record<string, string | string[] | undefined>;

export function parseAccountPage(value: string | string[] | undefined): number {
  const candidate = Array.isArray(value) ? value[0] : value;
  if (!candidate || !/^\d{1,6}$/.test(candidate)) {
    return 1;
  }
  return Math.max(1, Number(candidate));
}

export function accountPageHref(pathname: string, page: number, queryKey = 'page'): string {
  return page <= 1 ? pathname : `${pathname}?${queryKey}=${page}`;
}
