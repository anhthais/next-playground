import 'server-only';

import { draftMode } from 'next/headers';

import { getPublishedProductBySlug } from './cache';
import { getPreviewProductBySlugUncached } from './repository';
import type { ProductDetail } from './types';

export async function resolveProductForRequest(
  slug: string,
): Promise<{ preview: boolean; product: ProductDetail | null }> {
  const { isEnabled } = await draftMode();

  if (isEnabled) {
    return {
      preview: true,
      product: await getPreviewProductBySlugUncached(slug),
    };
  }

  return {
    preview: false,
    product: await getPublishedProductBySlug(slug),
  };
}
