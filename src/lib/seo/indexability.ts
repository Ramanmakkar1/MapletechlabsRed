import { getServiceCityCombo, isIndexableCityService, isIndexableLocationSlug, serviceCityHref } from '@/data/serviceCity';
import { canonicalPath } from './canonical';
import { isCityListiclePath, CITY_LISTICLE_RE } from './listicles';

const LISTICLE_SERVICE: Record<string, string> = {
  'software-development': 'software-development',
  'app-development': 'mobile-app-development',
  'ai-development': 'ai-ml',
  'web-development': 'web-development',
  'ui-ux-design': 'product-design',
  'saas-development': 'saas-development',
  'digital-marketing': 'digital-marketing',
  'blockchain-development': 'blockchain-web3',
};

/**
 * Paths that must never appear in a sitemap: they 301 elsewhere or are known
 * removed URLs. Keep this list next to the redirect rules in next.config.ts so
 * a URL cannot be redirected for visitors and still advertised to crawlers.
 */
export const NON_INDEXABLE_PATHS = new Set([
  '/locations/toronto/game-development',
  '/locations/saas-development-company-in-windsor',
  '/locations/kitchener/blockchain-web3',
  // Merged into /services/branding and /services/saas-development (owner decision).
  '/services/product-design/brand-identity',
  '/services/web-development/saas-platforms',
  // 301'd to service pages in next.config.ts (owner decision).
  '/blog/ai-development-companies-canada',
  '/blog/digital-marketing-cost-canada',
  // Canonicalised to /services/mobile-app-development/<city> (owner decision:
  // keep the services pages, stop the competing /locations app-development
  // keyword pages from appearing in the index and sitemap).
  '/locations/app-development-company-in-edmonton',
  '/locations/app-development-company-in-calgary',
  '/locations/app-development-company-in-toronto',
  '/locations/app-development-company-in-vancouver',
  // Niche services whose mesh pages are noindexed outside the major tech
  // cities (see NICHE_SERVICES / isServedCityService in serviceCity.ts).
  '/locations/winnipeg/ar-vr',
  '/locations/halifax/ar-vr',
  '/locations/victoria/ar-vr',
  '/locations/saskatoon/ar-vr',
  '/locations/kitchener/ar-vr',
  '/locations/london-on/ar-vr',
  '/locations/mississauga/ar-vr',
  '/locations/hamilton/ar-vr',
  '/locations/surrey/ar-vr',
  '/locations/burnaby/ar-vr',
  '/locations/regina/ar-vr',
  '/locations/quebec-city/ar-vr',
  '/locations/brampton/ar-vr',
  '/locations/markham/ar-vr',
  '/locations/windsor/ar-vr',
  '/locations/kelowna/ar-vr',
  '/locations/laval/ar-vr',
  '/locations/gatineau/ar-vr',
  '/locations/winnipeg/blockchain-web3',
  '/locations/halifax/blockchain-web3',
  '/locations/victoria/blockchain-web3',
  '/locations/saskatoon/blockchain-web3',
  '/locations/kitchener/blockchain-web3',
  '/locations/london-on/blockchain-web3',
  '/locations/mississauga/blockchain-web3',
  '/locations/hamilton/blockchain-web3',
  '/locations/surrey/blockchain-web3',
  '/locations/burnaby/blockchain-web3',
  '/locations/regina/blockchain-web3',
  '/locations/quebec-city/blockchain-web3',
  '/locations/brampton/blockchain-web3',
  '/locations/markham/blockchain-web3',
  '/locations/windsor/blockchain-web3',
  '/locations/kelowna/blockchain-web3',
  '/locations/laval/blockchain-web3',
  '/locations/gatineau/blockchain-web3',
  '/locations/winnipeg/game-development',
  '/locations/halifax/game-development',
  '/locations/victoria/game-development',
  '/locations/saskatoon/game-development',
  '/locations/kitchener/game-development',
  '/locations/london-on/game-development',
  '/locations/mississauga/game-development',
  '/locations/hamilton/game-development',
  '/locations/surrey/game-development',
  '/locations/burnaby/game-development',
  '/locations/regina/game-development',
  '/locations/quebec-city/game-development',
  '/locations/brampton/game-development',
  '/locations/markham/game-development',
  '/locations/windsor/game-development',
  '/locations/kelowna/game-development',
  '/locations/laval/game-development',
  '/locations/gatineau/game-development',
]);

/**
 * Paths whose own route metadata sets `robots: { index: false }`. They are live
 * and reachable (200) but must never be advertised to crawlers, so the sitemap,
 * llms.txt and internal-link helpers all drop them. Keep this list next to the
 * `robots` export of each page so a noindex page cannot be re-advertised by a
 * sitemap or link change.
 */
export const NOINDEX_PATHS = new Set([
  '/blog/blockchain-development-companies-canada',
  '/blog/saas-guide',
  '/blog/software-development-companies-calgary',
  '/blog/top-seo-companies-canada',
  '/blog/top-software-development-companies-canada',
  '/blog/web-development-companies-toronto',
  // Owner rule 2026-11-04: these two sites keep their noindex until Raman moves
  // them to their new domains.
  '/themailsignature',
  '/socialapp',
]);

/**
 * Shared indexability rule for sitemap entries. A canonical path is eligible
 * only when it is not redirected/removed, not marked noindex, and its route
 * metadata does not mark it noindex (city/service mesh pages use
 * isIndexableCityService for that).
 */
export function isIndexableSitemapPath(pathname: string): boolean {
  if (NON_INDEXABLE_PATHS.has(pathname)) return false;
  if (NOINDEX_PATHS.has(pathname)) return false;
  const lower = pathname.toLowerCase();
  if (lower.includes('themailsignature') || lower.includes('socialapp')) return false;

  // /blog/app-development-companies-edmonton sets no robots noindex and uses a
  // self canonical, so it stays indexable even though its slug looks like a
  // city listicle. Every other /blog/<city>-companies-* post is a listicle.
  if (pathname !== '/blog/app-development-companies-edmonton' && isCityListiclePath(pathname)) return false;

  const mesh = pathname.match(/^\/locations\/([^/]+)\/([^/]+)$/);
  if (mesh && !isIndexableCityService(mesh[1], mesh[2])) return false;

  const kw = pathname.match(/^\/locations\/([^/]+)$/);
  if (kw && !isIndexableLocationSlug(kw[1])) return false;

  return true;
}

export function isIndexableHref(href: string): boolean {
  return isIndexableSitemapPath(canonicalPath(href));
}

export function indexableLinkHref(href: string): string {
  if (!href.startsWith('/locations/')) return href;
  if (isIndexableHref(href)) return href;

  const m = href.match(/^\/locations\/([^/?#]+)(?:\/([^/?#]+))?\/?$/);
  if (!m) return href;

  if (m[2]) {
    return serviceCityHref(m[2], m[1]);
  }

  const combo = getServiceCityCombo(m[1]);
  return combo ? serviceCityHref(combo.serviceSlug, combo.citySlug) : href;
}

/**
 * Redirect map for 301'd blog posts. Keys are post slugs; values are the
 * redirect destinations from next.config.ts. When we link to a non-indexable
 * post, send crawlers to the redirect destination instead.
 */
export const BLOG_REDIRECTS: Record<string, string> = {
  'ai-development-companies-canada': '/services/ai-ml',
  'digital-marketing-cost-canada': '/services/digital-marketing',
};

/**
 * Returns the correct href for a blog post slug. If the post 301s elsewhere,
 * returns the redirect destination; otherwise returns /blog/<slug>.
 */
export function blogPostHref(slug: string): string {
  return BLOG_REDIRECTS[slug] ?? `/blog/${slug}`;
}

/**
 * Noindexed listicle posts whose body links should point at indexable
 * service/city equivalents instead.
 */
export const NOINDEX_BLOG_LINK_TARGETS: Record<string, string> = {
  '/blog/top-seo-companies-canada': '/services/digital-marketing/seo-services',
  '/blog/software-development-companies-calgary': '/locations/software-development-company-in-calgary',
  '/blog/web-development-companies-toronto': '/locations/web-development-company-in-toronto',
};

export function noindexBlogLinkTarget(href: string): string {
  if (href in NOINDEX_BLOG_LINK_TARGETS) return NOINDEX_BLOG_LINK_TARGETS[href];
  if (href.startsWith('/blog/')) {
    const slug = href.slice(6);
    if (slug in BLOG_REDIRECTS) return BLOG_REDIRECTS[slug];
    if (href !== '/blog/app-development-companies-edmonton' && isCityListiclePath(href)) {
      const m = slug.match(CITY_LISTICLE_RE);
      if (m) {
        const prefix = m[1];
        const city = m[3];
        if (prefix === 'seo') return '/services/digital-marketing/seo-services';
        if (prefix in LISTICLE_SERVICE) return serviceCityHref(LISTICLE_SERVICE[prefix], city);
      }
    }
  }
  return href;
}

export function rewriteLocationLinks(html: string): string {
  const rewritten = html.replace(/(href=["'])(\/locations\/[^"']+)([^"']*["'])/g, (_match, quote: string, href: string, rest: string) =>
    quote + indexableLinkHref(href) + rest
  );
  return rewritten.replace(/(href=["'])((?:\/blog\/[^"']+))([^"']*["'])/g, (_match, quote: string, href: string, rest: string) =>
    quote + noindexBlogLinkTarget(href) + rest
  );
}
