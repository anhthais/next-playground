import { fileURLToPath } from 'node:url';

import { migrate } from 'drizzle-orm/postgres-js/migrator';

import { client, db } from '@/lib/db/client';

const migrationsFolder = fileURLToPath(new URL('../drizzle/', import.meta.url));

async function releaseMigrate() {
  try {
    await migrate(db, { migrationsFolder });
    console.log('Database migrations are current.');
  } finally {
    await client.end();
  }
}

releaseMigrate().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Migration failed.');
  process.exitCode = 1;
});
