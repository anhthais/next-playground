import type { MetadataRoute } from 'next';

import { serverEnv } from '@/lib/env/server';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      allow: '/',
      disallow: ['/account', '/api', '/cart', '/checkout', '/labs', '/orders', '/studio'],
      userAgent: '*',
    },
    sitemap: new URL('/sitemap.xml', serverEnv.APP_URL).toString(),
  };
}
