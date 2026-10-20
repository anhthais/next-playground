import 'server-only';

import { jwtVerify, SignJWT } from 'jose';
import { cacheLife } from 'next/cache';
import { cookies } from 'next/headers';

import { serverEnv } from '@/lib/env/server';

import type { SessionClaims } from './types';

export const sessionCookieName = 'northstar:session';
const secret = new TextEncoder().encode(serverEnv.SESSION_SECRET);

async function getSessionVerificationTime() {
  'use cache';
  cacheLife('minutes');
  return new Date();
}

export async function readSession(): Promise<SessionClaims | null> {
  const token = (await cookies()).get(sessionCookieName)?.value;
  if (!token) {
    return null;
  }
  try {
    const { payload } = await jwtVerify(token, secret, {
      currentDate: await getSessionVerificationTime(),
    });
    if (typeof payload.sub !== 'string' || typeof payload.exp !== 'number') {
      return null;
    }
    return { userId: payload.sub, expiresAt: new Date(payload.exp * 1000).toISOString() };
  } catch {
    return null;
  }
}

export async function writeSession(userId: string) {
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);
  const token = await new SignJWT()
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .setProtectedHeader({ alg: 'HS256' })
    .sign(secret);
  (await cookies()).set(sessionCookieName, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
    path: '/',
  });
}
