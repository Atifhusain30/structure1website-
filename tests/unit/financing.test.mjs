import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('homepage financing preserves the dealer URL and separates credit from estimates', () => {
  const page = readFileSync('src/app/page.tsx', 'utf8');
  assert.ok(page.includes('Explore Financing'));
  assert.ok(page.includes('https://www.lyonfinancial.net/apply/?utm_source=dealer&utm_medium=referral&lid=11-23807'));
  assert.match(page, /Opens a credit application in a new tab/);
});
