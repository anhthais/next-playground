import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { haloOffset } from '../components/hero-halo/hero-halo-motion';

const bounds = { left: 100, top: 50, width: 800, height: 300 };

test('hero halo has a visible but bounded pointer response', () => {
  assert.deepEqual(haloOffset(500, 200, bounds), { x: 0, y: 0 });
  assert.deepEqual(haloOffset(900, 350, bounds), { x: 40, y: 40 });
  assert.deepEqual(haloOffset(-200, -200, bounds), { x: -40, y: -40 });
});

test('hero halo smooths transform updates on the compositor', () => {
  const styles = readFileSync('components/hero-halo/hero-halo.module.css', 'utf8');

  assert.match(styles, /transition:\s*transform 120ms ease-out/);
  assert.match(styles, /will-change:\s*transform/);
});
