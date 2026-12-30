import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs, ROOT } from '../helpers/load-ts.mjs';
import { existsSync } from 'node:fs';
import path from 'node:path';
const { services, divisions } = await loadTs('src/content/services.ts');
const { photos } = await loadTs('src/content/images.ts');
const { projects } = await loadTs('src/content/projects.ts');
test('four homeowner groups cover every service once', () => {
  assert.equal(divisions?.length, 4);
  assert.deepEqual(divisions.flatMap(d => d.slugs).sort(), services.map(s => s.slug).sort());
});
test('two separate idea galleries without portfolio crossovers', () => {
  const seen = new Set();
  for (const slug of ['landscaping','fencing']) {
    const ids = services.find(s => s.slug === slug).ideas;
    assert.equal(ids?.length, 7);
    for (const id of ids) {
      const p = photos[id];
      assert.match(p.alt, /^AI design concept:/);
      assert.ok(existsSync(path.join(ROOT, 'public', p.src)));
      seen.add(p.src);
    }
  }
  assert.equal(seen.size,14);
  assert.ok(projects.every(p => [p.cover,...p.gallery].every(id => !seen.has(photos[id].src))));
});
