import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('homepage financing preserves the dealer URL and separates credit from estimates', () => {
  const page = readFileSync('src/app/page.tsx', 'utf8');
  assert.ok(page.includes('Explore Financing'));
  assert.ok(page.includes('https://www.lyonfinancial.net/apply/?utm_source=dealer&utm_medium=referral&lid=11-23807'));
  assert.match(page, /Opens a credit application in a new tab/);
});
test('Option 1 places the form and visible financing before work', () => {
  const page = readFileSync('src/app/page.tsx','utf8');
  assert.ok(/<Hero>[\s\S]*<EstimateForm compact[\s\S]*<\/Hero>[\s\S]*Financing for your project[\s\S]*<HomeProof/.test(page));
});
test('optional financing goes into the existing Netlify message, never the Lead event', () => {
  const form = readFileSync('src/components/forms/EstimateForm.tsx','utf8');
  assert.ok(form.includes('type="checkbox" name="message" value="Send me financing information."'));
  assert.ok(form.includes("trackLead(String(body.get('service')"));
});
