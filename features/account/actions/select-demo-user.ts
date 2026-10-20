'use server';

import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { writeSession } from '@/lib/auth/session';
import { db } from '@/lib/db/client';
import { users } from '@/lib/db/schema';

export async function selectDemoUserAction(formData: FormData) {
  const slug = formData.get('user');
  if (slug !== 'shopper' && slug !== 'admin') {
    return;
  }
  const [user] = await db.select({ id: users.id }).from(users).where(eq(users.slug, slug));
  if (!user) {
    return;
  }
  await writeSession(user.id);
  redirect(slug === 'admin' ? '/studio' : '/account');
}
