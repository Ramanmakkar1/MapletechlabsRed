import assert from 'node:assert/strict';
import test from 'node:test';
import { isIndexableHref, isIndexableSitemapPath, indexableLinkHref, blogPostHref, rewriteLocationLinks, noindexBlogLinkTarget } from './indexability';
import { serviceCityHref } from '@/data/serviceCity';

test('isIndexableHref returns true for indexable internal links', () => {
  assert.equal(isIndexableHref('/locations/ai-development-company-in-edmonton'), true);
  assert.equal(isIndexableHref('/services/ai-ml'), true);
});

test('isIndexableHref returns false for non-indexable internal links', () => {
  assert.equal(isIndexableHref('/locations/ai-development-company-in-ottawa'), false);
  // Ottawa is not a mesh-index city, so keyword pages there are noindex.
  assert.equal(isIndexableHref('/locations/web-development-company-in-ottawa'), false);
  assert.equal(isIndexableHref('/locations/seo-company-in-edmonton'), false);
  assert.equal(isIndexableHref('/locations/digital-marketing-agency-in-edmonton'), false);
});

test('niche city+service pages stay out of the index and sitemap', () => {
  assert.equal(isIndexableSitemapPath('/locations/edmonton/ar-vr'), false);
  assert.equal(isIndexableSitemapPath('/locations/edmonton/blockchain-web3'), false);
  assert.equal(isIndexableSitemapPath('/locations/edmonton/game-development'), false);
  // cloud-devops is noindexed in the mesh cities (owner decision 2026-11-27).
  assert.equal(isIndexableSitemapPath('/locations/edmonton/cloud-devops'), false);
  // A non-niche, non-noindexed service in a mesh-index city stays indexable.
  assert.equal(isIndexableSitemapPath('/locations/edmonton/ai-ml'), true);
  // cloud-devops is noindexed in non-major cities and in Toronto (owner decision 2026-11-27).
  assert.equal(isIndexableSitemapPath('/locations/kitchener/cloud-devops'), false);
  assert.equal(isIndexableSitemapPath('/locations/toronto/cloud-devops'), false);
});

test('niche city+service pages in non-mesh cities stay out of the sitemap', () => {
  for (const city of ['winnipeg', 'halifax', 'victoria', 'saskatoon', 'kitchener', 'london-on', 'mississauga', 'hamilton', 'surrey', 'burnaby', 'regina', 'quebec-city', 'brampton', 'markham', 'windsor', 'kelowna', 'laval', 'gatineau']) {
    for (const service of ['ar-vr', 'blockchain-web3', 'game-development']) {
      const path = `/locations/${city}/${service}`;
      assert.equal(isIndexableSitemapPath(path), false, `${path} is noindexed and must be out of the sitemap`);
    }
  }
});

test('301-d blog posts stay out of the sitemap', () => {
  assert.equal(isIndexableSitemapPath('/blog/ai-development-companies-canada'), false);
  assert.equal(isIndexableSitemapPath('/blog/digital-marketing-cost-canada'), false);
  // Not redirected, stays indexable.
  assert.equal(isIndexableSitemapPath('/blog/website-cost-canada'), true);
});

test('noindex blog posts stay out of the sitemap and link rewrites', () => {
  for (const path of [
    '/blog/blockchain-development-companies-canada',
    '/blog/saas-guide',
    '/blog/software-development-companies-calgary',
    '/blog/top-seo-companies-canada',
    '/blog/top-software-development-companies-canada',
    '/blog/web-development-companies-toronto',
  ]) {
    assert.equal(isIndexableSitemapPath(path), false, `${path} is noindex and must be out of the sitemap`);
    assert.equal(isIndexableHref(path), false, `${path} is noindex and must not be a link target`);
  }
});

test('app-development-companies-edmonton is indexable again (self canonical, no robots noindex)', () => {
  assert.equal(isIndexableSitemapPath('/blog/app-development-companies-edmonton'), true);
  assert.equal(isIndexableHref('/blog/app-development-companies-edmonton'), true);
});

test('app-development location pages canonicalise to services and stay out of the sitemap', () => {
  for (const city of ['edmonton', 'calgary', 'toronto', 'vancouver']) {
    const path = `/locations/app-development-company-in-${city}`;
    assert.equal(isIndexableHref(path), false, `${path} must not be a link target`);
    assert.equal(isIndexableSitemapPath(path), false, `${path} must be out of the sitemap`);
  }
});

test('indexableLinkHref resolves noindexed /locations links to indexable equivalents', () => {
  // App development in Ottawa (not a mesh city for app dev) -> base services page
  assert.equal(
    indexableLinkHref('/locations/app-development-company-in-ottawa'),
    '/services/mobile-app-development'
  );
  // Edmonton is a mesh city, so app-development should resolve to /services/mobile-app-development/<city>
  assert.equal(
    indexableLinkHref('/locations/app-development-company-in-edmonton'),
    '/services/mobile-app-development/edmonton'
  );

  // Web design in Ottawa stays unchanged (no indexable equivalent)
  assert.equal(indexableLinkHref('/locations/web-design-company-in-ottawa'), '/locations/web-design-company-in-ottawa');
  // AI development in Edmonton stays unchanged
  assert.equal(indexableLinkHref('/locations/ai-development-company-in-edmonton'), '/locations/ai-development-company-in-edmonton');

  // City/service mesh URLs with second segment
  // Edmonton/web-development is indexable, so stays unchanged
  assert.equal(indexableLinkHref('/locations/edmonton/web-development'), '/locations/edmonton/web-development');
  // Non-indexable mesh in non-mesh city should resolve to services
  assert.equal(indexableLinkHref('/locations/toronto/game-development'), '/services/game-development');
});

test('indexableLinkHref resolves noindexed digital-marketing-agency location links to the services page', () => {
  assert.equal(indexableLinkHref('/locations/digital-marketing-agency-in-edmonton'), '/services/digital-marketing');
  assert.equal(indexableLinkHref('/services/ai-ml'), '/services/ai-ml');
});

test('rewriteLocationLinks replaces hrefs in HTML with indexable equivalents', () => {
  const html = '<a href="/locations/saas-development-company-in-montreal">x</a>';
  const result = rewriteLocationLinks(html);
  assert.ok(result.includes('href="/services/saas-development"'), `Expected indexable href in result: ${result}`);
  // Also test with single quotes
  const html2 = "<a href='/locations/saas-development-company-in-montreal'>x</a>";
  const result2 = rewriteLocationLinks(html2);
  assert.ok(result2.includes("href='/services/saas-development'"), `Expected indexable href in result: ${result2}`);
});

test('rewriteLocationLinks swaps noindexed listicle blog hrefs for indexable equivalents', () => {
  assert.ok(
    rewriteLocationLinks('<a href="/blog/top-seo-companies-canada">x</a>').includes('href="/services/digital-marketing/seo-services"'),
    'Expected SEO services href'
  );
  assert.ok(
    rewriteLocationLinks("<a href='/blog/software-development-companies-calgary'>x</a>").includes("href='/locations/software-development-company-in-calgary'"),
    'Expected Calgary location href'
  );
  assert.ok(
    rewriteLocationLinks('<a href="/blog/web-development-companies-toronto">x</a>').includes('href="/locations/web-development-company-in-toronto"'),
    'Expected Toronto location href'
  );
  // Indexable blog posts are left unchanged
  assert.equal(
    rewriteLocationLinks('<a href="/blog/website-cost-canada">x</a>'),
    '<a href="/blog/website-cost-canada">x</a>'
  );
});

test('blogPostHref returns redirect destination for 301-d blog posts', () => {
  assert.equal(blogPostHref('ai-development-companies-canada'), '/services/ai-ml');
  assert.equal(blogPostHref('digital-marketing-cost-canada'), '/services/digital-marketing');
});

test('blogPostHref returns /blog/<slug> for indexable posts', () => {
  assert.equal(blogPostHref('website-cost-canada'), '/blog/website-cost-canada');
  assert.equal(blogPostHref('top-10-unicorn-apps-2026'), '/blog/top-10-unicorn-apps-2026');
});

test('blogPostHref sends 301-d posts to their service path', () => {
  assert.equal(blogPostHref('ai-development-companies-canada'), '/services/ai-ml');
  assert.equal(blogPostHref('digital-marketing-cost-canada'), '/services/digital-marketing');
  assert.equal(blogPostHref('saas-guide'), '/blog/saas-guide');
});

test('noindexBlogLinkTarget retargets city listicles to indexable service+city pages', () => {
  // SEO listicle -> SEO services page
  assert.equal(noindexBlogLinkTarget('/blog/seo-companies-calgary'), '/services/digital-marketing/seo-services');
  // Software development listicle -> indexable service city page
  assert.equal(
    noindexBlogLinkTarget('/blog/software-development-companies-vancouver'),
    serviceCityHref('software-development', 'vancouver')
  );
  // Existing NOINDEX_BLOG_LINK_TARGETS still work
  assert.equal(noindexBlogLinkTarget('/blog/top-seo-companies-canada'), '/services/digital-marketing/seo-services');
  assert.equal(noindexBlogLinkTarget('/blog/software-development-companies-calgary'), '/locations/software-development-company-in-calgary');
  assert.equal(noindexBlogLinkTarget('/blog/web-development-companies-toronto'), '/locations/web-development-company-in-toronto');
  // BLOG_REDIRECTS (301-d posts) work
  assert.equal(noindexBlogLinkTarget('/blog/ai-development-companies-canada'), '/services/ai-ml');
  assert.equal(noindexBlogLinkTarget('/blog/digital-marketing-cost-canada'), '/services/digital-marketing');
  // Indexable blog posts unchanged
  assert.equal(noindexBlogLinkTarget('/blog/website-cost-canada'), '/blog/website-cost-canada');
  // app-development-companies-edmonton is indexable, so unchanged
  assert.equal(noindexBlogLinkTarget('/blog/app-development-companies-edmonton'), '/blog/app-development-companies-edmonton');
  // ui-ux-design-companies-canada is a Canada-wide listicle, not a city one, unchanged
  assert.equal(noindexBlogLinkTarget('/blog/ui-ux-design-companies-canada'), '/blog/ui-ux-design-companies-canada');
});
