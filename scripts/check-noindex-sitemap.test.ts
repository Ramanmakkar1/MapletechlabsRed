import assert from 'node:assert/strict';
import test from 'node:test';
import { SITEMAP_CHILDREN } from '../src/lib/sitemap-data';
import { canonicalPath } from '../src/lib/seo/canonical';
import { isIndexableSitemapPath } from '../src/lib/seo/indexability';
import { isCityListiclePath } from '../src/lib/seo/listicles';

test('no sitemap entry serves X-Robots-Tag noindex or has meta robots noindex', () => {
  const allEntries = SITEMAP_CHILDREN.flatMap(child => child.entries());
  console.log(`Total sitemap entries: ${allEntries.length}`);

  // City listicle blog posts get X-Robots-Tag: noindex from middleware
  const listicleEntries = allEntries.filter(e => {
    const path = canonicalPath(e.loc);
    return path.startsWith('/blog/') && isCityListiclePath(path) && path !== '/blog/app-development-companies-edmonton';
  });
  assert.equal(listicleEntries.length, 0,
    `City listicle blog posts (X-Robots-Tag: noindex) found in sitemap: ${listicleEntries.map(e => e.loc).join(', ')}`);

  // Pages with robots: { index: false } in metadata
  const noindexEntries = allEntries.filter(e => !isIndexableSitemapPath(canonicalPath(e.loc)));
  assert.equal(noindexEntries.length, 0,
    `Non-indexable entries found in sitemap: ${noindexEntries.map(e => e.loc).join(', ')}`);
});
