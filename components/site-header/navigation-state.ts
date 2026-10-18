export const QUICK_VIEW_EVENT = 'northstar:quick-view';

export type HeaderMode = 'top' | 'expanded' | 'compact';

export function navigationDestination(
  pathname: string,
  interceptedQuickView = false,
): string | null {
  if (interceptedQuickView && pathname.startsWith('/products/')) {
    return '/search';
  }
  if (pathname === '/' || pathname.startsWith('/products/')) {
    return '/';
  }
  if (pathname === '/search' || pathname.startsWith('/search/')) {
    return '/search';
  }
  if (pathname === '/cart' || pathname.startsWith('/checkout')) {
    return '/cart';
  }
  if (pathname === '/account' || pathname.startsWith('/orders')) {
    return '/account';
  }
  if (pathname === '/studio' || pathname.startsWith('/studio/')) {
    return '/studio';
  }
  // if (pathname === '/labs' || pathname.startsWith('/labs/')) {
  //   return '/labs';
  // }
  return null;
}

export const navigationLinks = [
  { href: '/', label: 'Shop' },
  { href: '/search', label: 'Search' },
  { href: '/cart', label: 'Cart' },
  { href: '/account', label: 'Account' },
  { href: '/studio', label: 'Studio' },
  // { href: '/labs', label: 'Labs' },
] as const;
