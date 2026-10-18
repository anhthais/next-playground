import { createHash, timingSafeEqual } from 'node:crypto';

import { draftMode } from 'next/headers';
import { NextResponse } from 'next/server';

import { getPreviewProductBySlugUncached } from '@/features/catalog/repository';
import { verifySession } from '@/lib/auth/dal';
import { serverEnv } from '@/lib/env/server';

function secretsMatch(supplied: string, configured: string) {
  const suppliedHash = createHash('sha256').update(supplied).digest();
  const configuredHash = createHash('sha256').update(configured).digest();

  return timingSafeEqual(suppliedHash, configuredHash);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const secret = url.searchParams.get('secret');
  const slugValues = url.searchParams.getAll('slug');

  if (!secret || slugValues.length !== 1 || !secretsMatch(secret, serverEnv.DRAFT_MODE_SECRET)) {
    return new NextResponse('Invalid preview request.', { status: 401 });
  }

  const viewer = await verifySession();
  if (viewer?.role !== 'admin') {
    return new NextResponse('Admin access required.', { status: 403 });
  }

  const product = await getPreviewProductBySlugUncached(slugValues[0]);
  if (!product) {
    return new NextResponse('Product not found.', { status: 404 });
  }

  const draft = await draftMode();
  draft.enable();

  return NextResponse.redirect(new URL(`/products/${product.slug}`, serverEnv.APP_URL));
}
