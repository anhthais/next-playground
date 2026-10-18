import { fileURLToPath } from 'node:url';

import { migrate } from 'drizzle-orm/postgres-js/migrator';

import { client, db } from '@/lib/db/client';

const migrationsFolder = fileURLToPath(new URL('../../drizzle/', import.meta.url));

async function runMigrations() {
  try {
    await migrate(db, { migrationsFolder });
  } finally {
    await client.end();
  }
}

runMigrations().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
