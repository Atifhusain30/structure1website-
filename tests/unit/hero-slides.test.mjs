import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { loadTs, ROOT } from '../helpers/load-ts.mjs';
const { projects } = await loadTs('src/content/projects.ts');
test('every homepage hero slide is a real project and filters cover every project', () => {
  const src = readFileSync(path.join(ROOT, 'src/components/home/Hero.tsx'), 'utf8');
  const slugs = [...src.match(/const slides = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  assert.equal(slugs.length, 4);
  for (const slug of slugs) assert.ok(projects.some(p => p.slug === slug), slug);
  const proof = readFileSync(path.join(ROOT, 'src/components/home/HomeProof.tsx'), 'utf8');
  for (const p of projects) assert.match(proof, new RegExp(`'?${p.service}'?:`), p.service);
});
