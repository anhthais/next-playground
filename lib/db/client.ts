import 'server-only';

import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

import * as schema from '@/lib/db/schema';
import { serverEnv } from '@/lib/env/server';

const client = postgres(serverEnv.DATABASE_URL, {
  max: 10,
});

export const db = drizzle(client, { schema });

export { client };
