import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const featureSelectors = [
  'account-',
  'activity-list',
  'appearance-switcher',
  'cart-',
  'catalog-',
  'category-entries',
  'dev-settings',
  'evidence-panel',
  'implementation-map',
  'lab-',
  'product-',
  'request-timeline',
  'review-list',
  'routing-probe',
  'search-',
  'section-heading',
  'stock-status-',
  'studio-',
] as const;

test('global css contains no feature-owned selectors', () => {
  const globals = readFileSync('app/globals.css', 'utf8');

  for (const selector of featureSelectors) {
    assert.doesNotMatch(globals, new RegExp(`\\.${selector}`), `${selector} must be colocated`);
  }
});
