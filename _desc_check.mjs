import { readFileSync } from 'fs';

// Replicate src/lib/seo/description.ts logic to verify rendered lengths.
const MIN = 140, MAX = 155;
const FACT = 'Mapletech Labs is a Canadian software development company building web, mobile and AI products for businesses in Edmonton, Calgary, Toronto and Vancouver.';
const NOBRAND = 'We are a Canadian software development company building web, mobile and AI products for businesses in Edmonton, Calgary, Toronto and Vancouver.';

function truncateAtWordBoundary(text) {
  const spaceIndex = text.lastIndexOf(' ', MAX);
  const cut = spaceIndex >= MIN ? text.slice(0, spaceIndex) : text.slice(0, MAX);
  return cut.replace(/[.,;:!?\-–—]+$/, '').trim();
}
function seoDescription(text) {
  const trimmed = text.trim();
  if (trimmed.length > MAX) {
    const cleaned = truncateAtWordBoundary(trimmed);
    if (cleaned.length >= MIN) return cleaned;
    return trimmed.slice(0, MAX).replace(/[.,;:!?\-–—]+$/, '').trim();
  }
  if (trimmed.length >= MIN) return trimmed;
  const context = /mapletech/i.test(trimmed) ? NOBRAND : FACT;
  const extended = `${trimmed} ${context}`.trim();
  if (extended.length <= MAX) return extended;
  const cleaned = truncateAtWordBoundary(extended);
  if (cleaned.length >= MIN) return cleaned;
  return extended.slice(0, MAX).replace(/[.,;:!?\-–—]+$/, '').trim();
}

const src = readFileSync('src/data/articles.ts', 'utf8');
const slugs = [
  'custom-software-vs-off-the-shelf',
  'use-claude-for-free',
  'run-ai-models-locally-free',
  'saas-development-company-canada',
  'what-is-agentic-ai',
  'website-development-company-canada',
  'build-saas-mvp-8-weeks',
];
for (const s of slugs) {
  const i = src.indexOf(`slug: '${s}'`);
  const j = src.indexOf('metaDescription', i);
  const after = src.slice(j + 'metaDescription:'.length);
  const q = after.indexOf("'");
  let k = q + 1, buf = '';
  while (k < after.length) {
    if (after[k] === '\\') { buf += after[k] + after[k + 1]; k += 2; continue; }
    if (after[k] === "'") break;
    buf += after[k]; k += 1;
  }
  const rendered = seoDescription(buf);
  console.log(`${s} => rendered [${rendered.length}] ${rendered.slice(0, 160)}`);
}

const pageDescs = {
  'website-cost-canada': 'Website development cost in Canada for 2026: CAD price ranges by project type, the cost drivers behind them, and budget tips to use before you build.',
  'top-10-unicorn-apps-2026': 'Top 10 unicorn apps of 2026: how each mobile product reached a $1B valuation, and the growth, AI and onboarding lessons founders can apply today.',
  'web-development-companies-toronto': 'Web development companies in Toronto for 2026: compare services, experience and track records, then use our hiring checklist to pick the right partner.',
  'saas-development-cost-canada': 'SaaS development cost in Canada for 2026: MVP and enterprise CAD budgets, timelines and cost drivers, so you can plan your scope before requesting quotes.',
  'top-software-development-companies-canada': 'Top software development companies in Canada for 2026: 10 picks compared on specialization, delivery, code ownership, support and budget fit.',
};
for (const [s, d] of Object.entries(pageDescs)) {
  const rendered = seoDescription(d);
  console.log(`${s} => rendered [${rendered.length}] ${rendered.slice(0, 160)}`);
}
