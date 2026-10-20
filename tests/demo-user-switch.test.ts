import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('demo user switch navigates with the newly written session', () => {
  const source = readFileSync('features/account/actions/select-demo-user.ts', 'utf8');

  assert.match(source, /import \{ redirect \} from 'next\/navigation'/);
  assert.match(source, /await writeSession\(user\.id\);\s+redirect\(slug === 'admin' \? '\/studio' : '\/account'\)/);
  assert.doesNotMatch(source, /\brefresh\(\)/);
});
