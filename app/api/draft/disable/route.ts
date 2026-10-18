import { draftMode } from 'next/headers';
import { NextResponse } from 'next/server';

import { serverEnv } from '@/lib/env/server';

export async function POST() {
  const draft = await draftMode();
  draft.disable();

  return NextResponse.redirect(new URL('/', serverEnv.APP_URL), 303);
}
