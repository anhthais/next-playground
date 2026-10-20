import 'server-only';

import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';
import { cache } from 'react';

import { db } from '@/lib/db/client';
import { users } from '@/lib/db/schema';

import { readSession } from './session';
import type { Viewer } from './types';

export const verifySession = cache(async (): Promise<Viewer | null> => {
  const session = await readSession();
  if (!session) {
    return null;
  }

  // The cookie carries only identity; authorization always uses the current database role.
  const [viewer] = await db
    .select({ id: users.id, slug: users.slug, displayName: users.displayName, role: users.role })
    .from(users)
    .where(eq(users.id, session.userId));
  if (!viewer || (viewer.role !== 'shopper' && viewer.role !== 'admin')) {
    return null;
  }
  return { ...viewer, role: viewer.role };
});

export const requireViewer = cache(async (): Promise<Viewer> => {
  const viewer = await verifySession();
  if (!viewer) {
    redirect('/');
  }
  return viewer;
});

export const requireRole = cache(async (role: Viewer['role']): Promise<Viewer> => {
  const viewer = await requireViewer();
  if (viewer.role !== role) {
    redirect('/?access=admin-required');
  }
  return viewer;
});
