import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('dev settings preserves reduced-transparency and backdrop fallbacks', () => {
  const source = readFileSync('components/dev-settings/dev-settings.tsx', 'utf8');

  assert.match(source, /prefers-reduced-transparency:reduce/);
  assert.match(source, /supports-\[not_\(backdrop-filter:blur\(1px\)\)\]/);
});

test('repeated account and lab panel recipes have scoped owners', () => {
  const accountPanel = readFileSync('app/(account)/account/_components/account-panel.tsx', 'utf8');
  const labPanel = readFileSync('features/labs/components/lab-panel.ts', 'utf8');

  assert.match(accountPanel, /export function AccountPanel/);
  assert.match(labPanel, /export const labPanelClassName/);
});
