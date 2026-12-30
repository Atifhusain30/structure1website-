import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from '../helpers/load-ts.mjs';
const {services} = await loadTs('src/content/services.ts');
const {photos} = await loadTs('src/content/images.ts');
const { projects } = await loadTs('src/content/projects.ts');
test('kitchen ideas are labelled and separate from completed projects', () => {
  for (const id of ['concept-kitchen-island', 'concept-kitchen-corner']) {
    assert.match(photos[id]?.alt ?? '', /^AI design concept:/);
    assert.ok(projects.every(p => ![p.cover, ...p.gallery].includes(id)));
  }
});
test('Outdoor Living shows three distinct kitchen photos from the actual renovation', () => {
  const shots = services.find(s => s.slug === 'outdoor-living').gallery.map(id => photos[id].src);
  assert.equal(new Set(shots.filter(s => s.includes('/outdoor-renovation/') && s.includes('kitchen'))).size, 3);
});
