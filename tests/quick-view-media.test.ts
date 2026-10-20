import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('quick view image fills its desktop media column and stays bounded on mobile', () => {
  const source = readFileSync(
    'app/(storefront)/search/@quickView/(..)products/[slug]/_components/product-quick-view.tsx',
    'utf8',
  );

  assert.match(source, /items-center/);
  assert.match(source, /\[&_img\]:h-full/);
  assert.match(source, /max-\[760px\]:\[&_img\]:h-auto/);
  assert.match(source, /max-\[760px\]:\[&_img\]:max-h-\[42svh\]/);
});
