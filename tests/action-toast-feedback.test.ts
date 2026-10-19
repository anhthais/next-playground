import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const actionFiles = [
  'app/(storefront)/checkout/_components/checkout-form.tsx',
  'app/(studio)/studio/products/[productId]/_components/inventory-editor.tsx',
  'app/(studio)/studio/products/[productId]/_components/product-editor.tsx',
];

test('action feedback is delivered by toast rather than inline UI', () => {
  for (const file of actionFiles) {
    const source = readFileSync(file, 'utf8');
    assert.match(source, /useActionToast/);
    assert.doesNotMatch(source, /ActionFeedback/);
  }

  const addToCart = readFileSync(
    'app/(storefront)/products/[slug]/_components/add-to-cart-form.tsx',
    'utf8',
  );
  assert.match(addToCart, /toast\.error/);
  assert.doesNotMatch(addToCart, /<Alert/);
  assert.equal(existsSync('components/action-feedback/action-feedback.tsx'), false);
});
