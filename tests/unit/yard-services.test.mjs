import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const catalog = readFileSync('src/content/services.ts', 'utf8');
for (const slug of ['landscaping', 'fencing']) {
  test(`${slug} has a dedicated service and home entry`, () => {
    assert.ok(catalog.includes(`slug: '${slug}'`));
    assert.ok(catalog.includes(`bySlug('${slug}')`));
  });
}
