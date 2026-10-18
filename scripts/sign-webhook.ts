import { createHmac } from 'node:crypto';
import { readFile } from 'node:fs/promises';

function readArgument(name: string) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

async function main() {
  const file = readArgument('--file');
  const timestamp = readArgument('--timestamp') ?? String(Math.floor(Date.now() / 1_000));
  const secret = process.env.CATALOG_WEBHOOK_SECRET ?? process.env.SESSION_SECRET;

  if (!file || !secret) {
    throw new Error(
      'Usage: pnpm webhook:sign --file <path> [--timestamp <unix>]. Set CATALOG_WEBHOOK_SECRET.',
    );
  }

  const rawBody = await readFile(file);
  const hmac = createHmac('sha256', secret);
  hmac.update(`${timestamp}.`);
  hmac.update(rawBody);

  process.stdout.write(
    JSON.stringify({
      timestamp,
      signature: hmac.digest('hex'),
    }),
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Unable to sign webhook.');
  process.exitCode = 1;
});
