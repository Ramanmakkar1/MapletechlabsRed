import { getArticle } from '@/data/articles';
import { provinceSlugs } from '@/data/provinces';
import { serviceCityCombos, agencyCombos, webDesignCombos, isPriorityService, MOBILE_APP_CITY_PAGES } from '@/data/serviceCity';
import { getServedCityServiceParams } from '@/data/city-service';
import { canonicalPath, siteOrigin } from '@/lib/seo/canonical';
import { isIndexableSitemapPath } from '@/lib/seo/indexability';

export const BASE_URL = siteOrigin();

/** Location URLs that 301 elsewhere, so they must not appear in the sitemap. */
const REDIRECTED_LOCATION_SLUGS = new Set([
  '/locations/toronto/game-development',
  '/locations/saas-development-company-in-windsor',
  '/locations/kitchener/blockchain-web3',
]);

export const serviceSlugs = [
  'mobile-app-development', 'ai-ml', 'web-development', 'software-development', 'product-design',
  'blockchain-web3', 'cloud-devops', 'ar-vr', 'digital-marketing',
  'wordpress-cms', 'game-development', 'branding', 'saas-development',
];

export const subServices: Record<string, string[]> = {
  'mobile-app-development': ['ios-app-development', 'android-app-development', 'flutter-development', 'react-native-apps', 'cross-platform-apps'],
  'ai-ml': ['llm-integration', 'ai-automation', 'computer-vision', 'predictive-analytics', 'ai-chatbots', 'ai-agent-development'],
  'web-development': ['nextjs-development', 'web-design', 'ecommerce-systems', 'shopify-development', 'api-backend', 'enterprise-portals'],
  'product-design': ['ui-ux-strategy', 'ux-audit', 'wireframing', 'prototyping', 'design-systems'],
  'blockchain-web3': ['smart-contracts', 'defi-protocols', 'nft-platforms', 'crypto-wallets', 'web3-dapps'],
  'cloud-devops': ['aws-architecture', 'kubernetes-docker', 'ci-cd-pipelines', 'infrastructure-as-code', 'performance-scaling'],
  'ar-vr': ['mobile-ar', 'vr-applications', 'webxr-experiences', 'apple-vision-pro', 'industrial-ar'],
  'digital-marketing': ['seo-services', 'local-seo', 'google-ads-ppc', 'social-media-marketing', 'content-marketing', 'performance-analytics'],
  'wordpress-cms': ['custom-wordpress-themes', 'woocommerce-stores', 'headless-wordpress', 'strapi-sanity-cms', 'site-speed-optimisation'],
  'game-development': ['mobile-games', 'unity-development', 'unreal-engine', 'hyper-casual-games', 'multiplayer-liveops'],
  'branding': ['brand-strategy', 'logo-visual-identity', 'brand-guidelines', 'rebranding', 'motion-video-branding'],
  'saas-development': ['saas-mvp-development', 'multi-tenant-architecture', 'billing-subscriptions', 'auth-sso', 'analytics-dashboards'],
  'software-development': ['legacy-software-modernization', 'healthcare-software', 'dedicated-development-team'],
};

export const industrySlugs = ['fintech', 'healthcare', 'ecommerce', 'logistics', 'edtech', 'enterprise'];

// Blog URLs included in blog-sitemap.xml. Redirected and 4xx guides are omitted.
// OWNER DECISION (Raman): 'use-claude-for-free', 'run-ai-models-locally-free' and 'top-10-unicorn-apps-2026' are consumer how-to/news posts that do not target a Mapletech service search. GSC 2026-11 shows 23 of 24 blog URLs not indexed, and core updates score the whole site. Options: (a) keep as-is, (b) noindex,follow and add them to THIN_BLOG_SLUGS. Kept unchanged until Raman decides.
export const blogSlugs = [
  'what-is-agentic-ai', 'build-saas-mvp-8-weeks', 'freelancer-vs-agency-vs-in-house-canada',
  'native-vs-cross-platform-vs-pwa', 'flutter-vs-react-native-canada', 'wordpress-vs-headless-cms-canada', 'web-app-vs-mobile-app-canada', 'custom-software-vs-off-the-shelf',
  'use-claude-for-free', 'run-ai-models-locally-free',
  'saas-development-company-canada', 'saas-development-companies-vancouver', 'saas-development-companies-toronto', 'saas-development-companies-calgary', 'saas-development-companies-montreal', 'website-development-company-canada',
  'agentic-ai-in-production', 'saas-ideas-2026', 'what-profitable-saas-gets-right',
  'top-10-unicorn-apps-2026', 'saas-guide', 'top-seo-companies-canada',
  'top-software-development-companies-canada',
  'app-development-cost-canada',
  'app-development-companies-edmonton', 'website-cost-canada',
  'choose-software-development-company-canada', 'web-development-companies-toronto',
  'saas-development-cost-canada', 'blockchain-development-companies-canada',
  'software-development-companies-calgary',
  'software-development-companies-vancouver',
  'software-development-companies-ottawa',
  'software-development-companies-montreal',
  'software-development-companies-toronto',
  'nrc-irap-funding-software-canada',
  'app-privacy-compliance-canada',
  'software-maintenance-cost-canada',
  'ai-development-cost-canada',
  'sred-software-development-canada',
  'software-development-contract-canada',
  'ui-ux-design-companies-canada',
  'ui-ux-design-cost-canada',
  'seo-companies-edmonton',
  'digital-marketing-agencies-edmonton',
  'digital-marketing-agencies-calgary',
  'digital-marketing-agencies-toronto',
  'digital-marketing-agencies-vancouver',
  'software-development-companies-edmonton',
  'app-development-companies-canada',
  'app-development-companies-calgary',
  'app-development-companies-ottawa',
  'app-development-companies-montreal',
  'app-development-companies-toronto',
  'seo-companies-calgary',
  'seo-companies-ottawa',
  'seo-companies-montreal',
  'ai-development-companies-toronto',
  'web-development-companies-edmonton',
  'ui-ux-design-companies-toronto',
  'seo-companies-toronto',
  'ui-ux-design-companies-vancouver',
  'ui-ux-design-companies-edmonton',
  'app-development-companies-vancouver',
  'seo-companies-vancouver',
  'web-development-companies-vancouver',
  'ai-development-companies-edmonton',
  'ai-development-companies-calgary',
  'ui-ux-design-companies-calgary',
  'ui-ux-design-companies-ottawa',
  'ui-ux-design-companies-montreal',
  'ai-development-companies-vancouver',
  'ai-development-companies-montreal',
  'ai-development-companies-ottawa',
  'web-development-companies-calgary',
  'web-development-companies-ottawa',
  'web-development-companies-montreal',
  'healthcare-software-development-canada',
  'healthcare-ai-development-canada',
  'shopify-vs-custom-ecommerce-canada',
  'ai-chatbot-development-cost-canada',
  'ai-chatbot-vs-ai-agent-for-business',
  'mobile-app-development-company-canada',
  'digital-marketing-agencies-ottawa',
  'digital-marketing-agencies-montreal',
  'digital-marketing-agencies-canada',
  'custom-software-development-cost-canada',
];

/**
 * Legacy "Top 10 companies" listicles that are thin (one-line entries per
 * company, no original analysis) and near-duplicate of each other. Google
 * crawls them but will not index them, so they are kept out of the blog
 * sitemap to stop wasting crawl budget. The pages stay live and linked; they
 * are simply not advertised to crawlers until they are rewritten with real
 * detail. The substantial guides and cost pages are unaffected.
 */
const THIN_BLOG_SLUGS = new Set([
  'top-seo-companies-canada',
  'top-software-development-companies-canada',
  'blockchain-development-companies-canada',
  'software-development-companies-calgary',
  'web-development-companies-toronto',
  'saas-guide',
]);

export const citySlugs = [
  'edmonton', 'toronto', 'vancouver', 'calgary', 'ottawa', 'montreal',
  'winnipeg', 'halifax', 'victoria', 'saskatoon', 'kitchener', 'london-on',
  'mississauga', 'hamilton', 'surrey', 'burnaby', 'regina', 'quebec-city',
  'brampton', 'markham', 'windsor', 'kelowna', 'laval', 'gatineau',
];

export type SitemapEntry = {
  loc: string;
  /** ISO date. Omitted when there is no real modification date for the URL. */
  lastmod?: string;
  changefreq: string;
  priority: string;
};

/** Escape the five XML-significant characters for use inside element text. */
export function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * True only when the entry's loc is already the page's own canonical URL: no
 * query string, hash, duplicate slash or trailing slash. A loc that canonicalises
 * elsewhere is a canonicalised duplicate, so it must not be advertised.
 */
function isSelfCanonicalLoc(loc: string): boolean {
  const path = canonicalPath(loc);
  if (path === '/') return loc === BASE_URL || loc === `${BASE_URL}/`;
  return loc === `${BASE_URL}${path}`;
}

/**
 * Keep redirected, removed, noindex and non-self-canonical URLs out of every
 * child sitemap. This is applied at the builder level so route handlers, the
 * sitemap index and llms.txt all consume the same indexability-safe list.
 */
export function filterIndexableEntries(entries: SitemapEntry[]): SitemapEntry[] {
  return entries.filter(entry =>
    isSelfCanonicalLoc(entry.loc) && isIndexableSitemapPath(canonicalPath(entry.loc))
  );
}

/** Newest lastmod among a set of entries, or undefined when none carries one. */
export function newestLastmod(entries: SitemapEntry[]): string | undefined {
  let newest: string | undefined;
  for (const entry of entries) {
    if (!entry.lastmod) continue;
    if (!newest || new Date(entry.lastmod) > new Date(newest)) newest = entry.lastmod;
  }
  return newest;
}

/*
 * Per-child entry builders. Only page-sitemap and blog-sitemap carry real
 * per-URL dates; the remaining children deliberately omit lastmod rather than
 * stamping the request time on every URL, which told crawlers that hundreds of
 * unchanged pages were modified on every fetch.
 */

export function pageSitemapEntries(): SitemapEntry[] {
  return filterIndexableEntries([
    { loc: BASE_URL, lastmod: '2026-11-23', changefreq: 'weekly', priority: '1.0' },
    { loc: `${BASE_URL}/about`, lastmod: '2026-11-13', changefreq: 'monthly', priority: '0.8' },
    { loc: `${BASE_URL}/contact`, lastmod: '2026-11-14', changefreq: 'monthly', priority: '0.9' },
    { loc: `${BASE_URL}/pricing`, lastmod: '2026-11-02', changefreq: 'monthly', priority: '0.8' },
    { loc: `${BASE_URL}/services`, lastmod: '2026-11-23', changefreq: 'weekly', priority: '0.9' },
    { loc: `${BASE_URL}/blog`, lastmod: '2026-11-23', changefreq: 'weekly', priority: '0.7' },
    { loc: `${BASE_URL}/case-studies`, lastmod: '2026-11-18', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/case-studies/fintech-trading-platform`, lastmod: '2026-11-12', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/case-studies/healthcare-telehealth`, lastmod: '2026-11-12', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/case-studies/ecommerce-platform`, lastmod: '2026-11-12', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/case-studies/logistics-platform`, lastmod: '2026-11-12', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/case-studies/real-estate-portal`, lastmod: '2026-11-12', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/case-studies/payments-api-platform`, lastmod: '2026-11-12', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/locations`, lastmod: '2026-11-23', changefreq: 'monthly', priority: '0.8' },
    { loc: `${BASE_URL}/faq`, lastmod: '2026-11-23', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/industries`, lastmod: '2026-11-23', changefreq: 'monthly', priority: '0.8' },
    { loc: `${BASE_URL}/about/raman-makkar`, lastmod: '2026-11-14', changefreq: 'monthly', priority: '0.6' },
    { loc: `${BASE_URL}/tools/cost-estimator`, lastmod: '2026-11-02', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/tools`, lastmod: '2026-11-03', changefreq: 'monthly', priority: '0.6' },
    { loc: `${BASE_URL}/tools/sred-estimator`, lastmod: '2026-11-03', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/tools/in-house-vs-agency`, lastmod: '2026-11-03', changefreq: 'monthly', priority: '0.7' },
    { loc: `${BASE_URL}/tools/project-brief`, lastmod: '2026-11-03', changefreq: 'monthly', priority: '0.7' },
  ]);
}

/*
 * Real publish/update dates for legacy posts that are not in
 * src/data/articles.ts. Posts in articles.ts use their own dateModified.
 */
const blogLastmod: Record<string, string> = {
  'top-10-unicorn-apps-2026':                    '2026-01-22',
  'saas-guide':                                  '2026-01-15',
  'top-seo-companies-canada':                    '2026-11-10',
  'top-software-development-companies-canada':   '2026-11-10',
  'app-development-cost-canada':                 '2026-02-05',
  'app-development-companies-edmonton':          '2026-02-14',
  'website-cost-canada':                         '2026-02-01',
  'choose-software-development-company-canada':  '2026-11-10',
  'web-development-companies-toronto':           '2026-11-10',
  'saas-development-cost-canada':                '2026-03-12',
  'saas-development-companies-montreal':         '2026-11-14',
  'blockchain-development-companies-canada':     '2026-03-10',
  'software-development-companies-calgary':      '2026-11-10',
  'digital-marketing-cost-canada':               '2026-03-14',
};

export function blogSitemapEntries(): SitemapEntry[] {
  return filterIndexableEntries(blogSlugs
    .filter(slug => !THIN_BLOG_SLUGS.has(slug))
    .map(slug => ({
      loc: `${BASE_URL}/blog/${slug}`,
      lastmod: getArticle(slug)?.dateModified ?? blogLastmod[slug],
      changefreq: 'monthly',
      priority: '0.6',
    })));
}

export function serviceSitemapEntries(): SitemapEntry[] {
  const services = serviceSlugs.map(slug => ({
    loc: `${BASE_URL}/services/${slug}`,
    changefreq: 'monthly',
    priority: '0.9',
  }));
  const cityServices = ['edmonton', 'calgary', 'toronto', 'vancouver'].map(city => ({
    loc: `${BASE_URL}/services/mobile-app-development/${city}`,
    changefreq: 'monthly',
    priority: '0.85',
  }));
  const standaloneServices = ['ai-consulting', 'software-maintenance', 'software-discovery'].map(slug => ({
    loc: `${BASE_URL}/services/${slug}`,
    changefreq: 'monthly',
    priority: '0.9',
  }));
  return filterIndexableEntries([...services, ...standaloneServices, ...cityServices]);
}

export function subserviceSitemapEntries(): SitemapEntry[] {
  return filterIndexableEntries(Object.entries(subServices).flatMap(([category, slugs]) =>
    slugs.map(slug => ({
      loc: `${BASE_URL}/services/${category}/${slug}`,
      changefreq: 'monthly',
      priority: '0.8',
    }))
  ));
}

export function industrySitemapEntries(): SitemapEntry[] {
  return filterIndexableEntries(industrySlugs.map(slug => ({
    loc: `${BASE_URL}/industries/${slug}`,
    changefreq: 'monthly',
    priority: '0.7',
  })));
}

export function locationSitemapEntries(): SitemapEntry[] {
  const provinces = provinceSlugs.map(slug => ({
    loc: `${BASE_URL}/locations/${slug}`,
    changefreq: 'monthly' as const,
    priority: '0.75',
  }));
  const cities = citySlugs.map(slug => ({
    loc: `${BASE_URL}/locations/software-development-company-in-${slug}`,
    changefreq: 'monthly' as const,
    priority: '0.7',
  }));
  const serviceCities = [...serviceCityCombos, ...agencyCombos, ...webDesignCombos]
    .filter(c => !REDIRECTED_LOCATION_SLUGS.has(`/locations/${c.slug}`))
    .filter(c => !(c.slug === `app-development-company-in-${c.citySlug}` && MOBILE_APP_CITY_PAGES.has(c.citySlug)))
    .map(c => ({
      loc: `${BASE_URL}/locations/${c.slug}`,
      changefreq: 'monthly' as const,
      priority: '0.85',
    }));
  const aiConsultingEdmonton = {
    loc: `${BASE_URL}/locations/ai-consulting-company-in-edmonton`,
    changefreq: 'monthly' as const,
    priority: '0.85',
  };
  const aiConsultingToronto = {
    loc: `${BASE_URL}/locations/ai-consulting-company-in-toronto`,
    changefreq: 'monthly' as const,
    priority: '0.85',
  };
  const healthcareEdmonton = {
    loc: `${BASE_URL}/locations/healthcare-software-development-company-in-edmonton`,
    changefreq: 'monthly' as const,
    priority: '0.85',
  };
  return filterIndexableEntries([...provinces, ...cities, ...serviceCities, aiConsultingEdmonton, aiConsultingToronto, healthcareEdmonton]);
}

export function localSeoSitemapEntries(): SitemapEntry[] {
  // Priority services now live at keyword URLs (in locationSitemapEntries), so
  // their old mesh URLs are excluded here to avoid duplicate listings. Niche
  // pairs that the page itself marks noindex are excluded as well. Use the same
  // served-params list as the route's generateStaticParams so the sitemap can
  // never advertise a mesh URL that is not prerendered (and would 404).
  return filterIndexableEntries(getServedCityServiceParams()
    .filter(({ service }) => !isPriorityService(service))
    .filter(({ city, service }) => !REDIRECTED_LOCATION_SLUGS.has(`/locations/${city}/${service}`))
    .map(({ city, service }) => ({
      loc: `${BASE_URL}/locations/${city}/${service}`,
      changefreq: 'monthly',
      // Thin city/niche pairs: keep them discoverable but below the service
      // and priority city-service pages so crawlers spend budget on pages
      // that can rank and convert.
      priority: '0.3',
    }))
  );
}

export function legalSitemapEntries(): SitemapEntry[] {
  return filterIndexableEntries(['privacy', 'terms', 'cookies'].map(slug => ({
    loc: `${BASE_URL}/${slug}`,
    changefreq: 'yearly',
    priority: '0.3',
  })));
}

/** Child sitemaps in index order, each paired with its entry builder. */
export const SITEMAP_CHILDREN: { file: string; entries: () => SitemapEntry[] }[] = [
  { file: 'page-sitemap.xml', entries: pageSitemapEntries },
  { file: 'service-sitemap.xml', entries: serviceSitemapEntries },
  { file: 'subservice-sitemap.xml', entries: subserviceSitemapEntries },
  { file: 'industry-sitemap.xml', entries: industrySitemapEntries },
  { file: 'blog-sitemap.xml', entries: blogSitemapEntries },
  { file: 'location-sitemap.xml', entries: locationSitemapEntries },
  { file: 'local-seo-sitemap.xml', entries: localSeoSitemapEntries },
  { file: 'legal-sitemap.xml', entries: legalSitemapEntries },
];

/** Sitemaps are crawler-facing and cheap; cache at the edge for 6h, serve stale for a day. */
export const SITEMAP_HEADERS = {
  'Content-Type': 'application/xml',
  'Cache-Control': 'public, s-maxage=21600, stale-while-revalidate=86400',
} as const;

export function buildUrlset(urls: SitemapEntry[]): string {
  const entries = urls.map(u => {
    const lastmod = u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${xmlEscape(u.loc)}</loc>${lastmod}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`;
}
