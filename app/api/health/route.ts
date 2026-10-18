import { NextResponse } from 'next/server';

import { serverEnv } from '@/lib/env/server';

export function GET() {
  return NextResponse.json(
    { status: 'ok', build: serverEnv.APP_VERSION },
    { headers: { 'cache-control': 'no-store' } },
  );
}
