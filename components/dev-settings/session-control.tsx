import { eq } from 'drizzle-orm';

import { readSession } from '@/lib/auth/session';
import { db } from '@/lib/db/client';
import { users } from '@/lib/db/schema';

import { SessionControlForm } from './session-control-form';

export async function SessionControl() {
  const session = await readSession();
  const [currentUser] = session
    ? await db.select({ slug: users.slug }).from(users).where(eq(users.id, session.userId))
    : [];

  return <SessionControlForm currentIdentity={currentUser?.slug ?? null} />;
}
