import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveBrandedTitle, MAX_TITLE_LENGTH } from './title.ts';

test('resolveBrandedTitle keeps all audited page titles within 60 characters', () => {
  const auditedTitles = [
    'Logistics Platform Case Study: 15K+ Daily Deliveries',
    'Website Cost in Canada 2026: Pricing Guide | Mapletech Labs',
    'Web Development Companies Toronto',
    'SEO Services Canada for Business Growth | Mapletech Labs',
    'SaaS Development Cost Canada: 2026 Guide',
    'App Development Companies Edmonton 2026',
  ];
  for (const title of auditedTitles) {
    const resolved = resolveBrandedTitle(title);
    assert.ok(
      resolved.length <= MAX_TITLE_LENGTH,
      `Title "${resolved}" is ${resolved.length} chars (max ${MAX_TITLE_LENGTH})`,
    );
  }
});

test('resolveBrandedTitle drops the brand when it would push past 60 chars', () => {
  const long = 'Enterprise SaaS Platform Development for Global Fintech Companies | Mapletech Labs';
  const resolved = resolveBrandedTitle(long);
  assert.ok(resolved.length <= MAX_TITLE_LENGTH);
  assert.ok(!resolved.includes('Mapletech Labs'), 'brand should be dropped for over-long titles');
});

test('resolveBrandedTitle appends brand to short titles', () => {
  const resolved = resolveBrandedTitle('Web Development Companies Toronto');
  assert.ok(resolved.includes('Mapletech Labs'));
  assert.ok(resolved.length <= MAX_TITLE_LENGTH);
});
