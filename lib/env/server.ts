import 'server-only';

import { z } from 'zod';

const serverEnvSchema = z.object({
  APP_URL: z.string().url('APP_URL must be a valid absolute URL.').default('http://localhost:3000'),
  APP_VERSION: z.string().trim().min(1).max(80).default('0.1.0'),
  CATALOG_WEBHOOK_SECRET: z
    .string()
    .min(32, 'CATALOG_WEBHOOK_SECRET must be at least 32 characters.'),
  DATABASE_URL: z
    .string()
    .min(1, 'DATABASE_URL is required.')
    .url('DATABASE_URL must be a valid PostgreSQL connection URL.')
    .refine(
      (value) => /^postgres(?:ql)?:\/\//i.test(value),
      'DATABASE_URL must use the postgres:// or postgresql:// protocol.',
    ),
  LABS_ENABLED: z.string().optional().default('0'),
  DRAFT_MODE_SECRET: z.string().min(32, 'DRAFT_MODE_SECRET must be at least 32 characters.'),
  SESSION_SECRET: z.string().min(32, 'SESSION_SECRET must be at least 32 characters.'),
});

const parsedEnvironment = serverEnvSchema.safeParse({
  APP_URL: process.env.APP_URL,
  APP_VERSION: process.env.APP_VERSION,
  CATALOG_WEBHOOK_SECRET: process.env.CATALOG_WEBHOOK_SECRET ?? process.env.SESSION_SECRET,
  DATABASE_URL: process.env.DATABASE_URL,
  DRAFT_MODE_SECRET: process.env.DRAFT_MODE_SECRET ?? process.env.SESSION_SECRET,
  LABS_ENABLED: process.env.LABS_ENABLED,
  SESSION_SECRET: process.env.SESSION_SECRET,
});

if (!parsedEnvironment.success) {
  throw new Error(
    `Invalid server environment: ${parsedEnvironment.error.issues.map((issue) => issue.message).join(' ')}`,
  );
}

export const serverEnv = {
  APP_URL: parsedEnvironment.data.APP_URL,
  APP_VERSION: parsedEnvironment.data.APP_VERSION,
  CATALOG_WEBHOOK_SECRET: parsedEnvironment.data.CATALOG_WEBHOOK_SECRET,
  DATABASE_URL: parsedEnvironment.data.DATABASE_URL,
  DRAFT_MODE_SECRET: parsedEnvironment.data.DRAFT_MODE_SECRET,
  LABS_ENABLED: parsedEnvironment.data.LABS_ENABLED === '1',
  SESSION_SECRET: parsedEnvironment.data.SESSION_SECRET,
};
