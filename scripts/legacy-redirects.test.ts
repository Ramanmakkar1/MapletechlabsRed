import assert from 'node:assert/strict';
import test from 'node:test';
import nextConfig from '../next.config';

const oneHopRedirects = [
  ['/fr', '/'],
  ['/fr/locations/saas-development-company-in-calgary', '/locations/saas-development-company-in-calgary'],
  ['/fr/locations/winnipeg/digital-marketing', '/services/digital-marketing/seo-services'],
  ['/fr/locations/quebec-city/digital-marketing', '/services/digital-marketing/seo-services'],
  ['/fr/locations/web-development-company-in-winnipeg', '/services/web-development'],
  ['/fr/locations/calgary/digital-marketing', '/services/digital-marketing/seo-services'],
  ['/fr/locations/saas-development-company-in-hamilton', '/services/saas-development'],
  ['/fr/locations/saas-development-company-in-kelowna', '/services/saas-development'],
  ['/fr/locations/vancouver/cloud-devops', '/services/cloud-devops'],
  ['/fr/locations/laval/product-design', '/services/product-design'],
  ['/fr/locations/ai-development-company-in-burnaby', '/services/ai-ml'],
  ['/fr/locations/app-development-company-in-vancouver', '/services/mobile-app-development/vancouver'],
  ['/fr/blog/ai-development-companies-canada', '/services/ai-ml'],
  ['/fr/blog/digital-marketing-cost-canada', '/services/digital-marketing'],
  ['/locations/edmonton/web-development', '/locations/web-development-company-in-edmonton'],
  ['/locations/montreal/digital-marketing', '/services/digital-marketing/seo-services'],
  ['/fr/locations/ottawa/digital-marketing', '/services/digital-marketing/seo-services'],
  ['/locations/winnipeg/ai-ml', '/locations/ai-development-company-in-winnipeg'],
  ['/fr/locations/ai-development-company-in-winnipeg', '/locations/ai-development-company-in-winnipeg'],
  ['/locations/regina/ai-ml', '/locations/ai-development-company-in-regina'],
  ['/fr/locations/ui-ux-design-company-in-halifax', '/services/product-design'],
] as const;

test('legacy French and service-city URLs each have one 301 to their final English page', async () => {
  assert.equal(typeof nextConfig.redirects, 'function');
  const redirects = await nextConfig.redirects!();
  const frenchCatchAll = redirects.filter((redirect) => redirect.source === '/fr/:path*');
  assert.equal(frenchCatchAll.length, 1);
  assert.equal(frenchCatchAll[0].statusCode, 301);
  assert.equal(frenchCatchAll[0].destination, '/:path*');

  for (const [source, destination] of oneHopRedirects) {
    const matches = redirects.filter((redirect) => redirect.source === source);
    assert.equal(matches.length, 1, `${source} must have exactly one redirect rule`);
    assert.equal(matches[0].statusCode, 301, `${source} must return a 301`);
    assert.equal(matches[0].destination, destination, `${source} must redirect to its English page`);
    assert.equal(
      redirects.some((redirect) => redirect.source === destination),
      false,
      `${source} must not redirect through another rule at ${destination}`,
    );
  }
});

const legacyServiceRedirects: Array<[string, string]> = [
  ['/digital-marketing-company-in-edmonton', '/services/digital-marketing'],
  ['/digital-marketing-company-in-toronto', '/services/digital-marketing'],
  ['/digital-marketing-company-in-vancouver', '/services/digital-marketing'],
  ['/digital-marketing-company-in-calgary', '/services/digital-marketing'],
  ['/seo-company-in-edmonton', '/services/digital-marketing/seo-services'],
  ['/seo-company-in-toronto', '/services/digital-marketing/seo-services'],
  ['/seo-company-in-vancouver', '/services/digital-marketing/seo-services'],
  ['/seo-company-in-calgary', '/services/digital-marketing/seo-services'],
] as const;

test('legacy /seo-company-in-* and /digital-marketing-company-in-* rules are permanent 301s to indexable service pages', async () => {
  const redirects = await nextConfig.redirects!();
  for (const [source, destination] of legacyServiceRedirects) {
    const matches = redirects.filter((redirect) => redirect.source === source);
    assert.equal(matches.length, 1, `${source} must have exactly one redirect rule`);
    assert.equal(matches[0].permanent, true, `${source} must be permanent`);
    assert.equal(matches[0].destination, destination, `${source} must redirect to its indexable service page`);
  }
});

test('legacy /app-development-company-in-saskatchewan-2 has one permanent 301 to the mobile app service page', async () => {
  const redirects = await nextConfig.redirects!();
  const matches = redirects.filter((redirect) => redirect.source === '/app-development-company-in-saskatchewan-2');
  assert.equal(matches.length, 1, '/app-development-company-in-saskatchewan-2 must have exactly one redirect rule');
  assert.equal(matches[0].permanent, true, '/app-development-company-in-saskatchewan-2 must be permanent');
  assert.equal(matches[0].destination, '/services/mobile-app-development', '/app-development-company-in-saskatchewan-2 must redirect to the mobile app service page');
});

test('legacy /mobile-app-development-<city> and /web-development-<city> 301 to indexable pages', async () => {
  const redirects = await nextConfig.redirects!();
  const legacyCityShort: Array<[string, string]> = [
    ['/mobile-app-development-winnipeg', '/services/mobile-app-development'],
    ['/mobile-app-development-victoria', '/locations/app-development-company-in-victoria'],
    ['/web-development-halifax', '/services/web-development'],
    ['/web-development-calgary', '/locations/web-development-company-in-calgary'],
  ];
  for (const [source, destination] of legacyCityShort) {
    const matches = redirects.filter((redirect) => redirect.source === source);
    assert.equal(matches.length, 1, `${source} must have exactly one redirect rule`);
    assert.equal(matches[0].statusCode, 301, `${source} must return a 301`);
    assert.equal(matches[0].destination, destination, `${source} must redirect to its indexable page`);
  }
});

test('legacy /software-development-company-in-<city> and /web-development-company-in-<city> root URLs 301 to indexable pages', async () => {
  const redirects = await nextConfig.redirects!();
  const legacyRoot: Array<[string, string]> = [
    ['/software-development-company-in-winnipeg', '/locations/software-development-company-in-winnipeg'],
    ['/web-development-company-in-halifax', '/services/web-development'],
  ];
  for (const [source, destination] of legacyRoot) {
    const matches = redirects.filter((redirect) => redirect.source === source);
    assert.equal(matches.length, 1, `${source} must have exactly one redirect rule`);
    assert.equal(matches[0].permanent, true, `${source} must be permanent`);
    assert.equal(matches[0].destination, destination, `${source} must redirect to its indexable page`);
  }
});

test('4xx blog posts 301 to their indexable service pages', async () => {
  const redirects = await nextConfig.redirects!();
  const blogRedirects: Array<[string, string]> = [
    ['/blog/ai-development-companies-canada', '/services/ai-ml'],
    ['/blog/digital-marketing-cost-canada', '/services/digital-marketing'],
  ];
  for (const [source, destination] of blogRedirects) {
    const matches = redirects.filter((redirect) => redirect.source === source);
    assert.equal(matches.length, 1, `${source} must have exactly one redirect rule`);
    assert.equal(matches[0].permanent, true, `${source} must be permanent`);
    assert.equal(matches[0].destination, destination, `${source} must redirect to its indexable service page`);
  }
});
