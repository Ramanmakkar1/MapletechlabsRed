import path from 'node:path';
import { execSync } from 'node:child_process';
import type { NextConfig } from "next";
import {
  STATIC_TEMPLATE_CACHE,
  STATIC_TEMPLATE_CDN_CACHE,
  STATIC_SERVICE_LOCATION_CACHE,
  STATIC_SERVICE_LOCATION_CDN_CACHE,
} from './src/lib/cache-headers';

function buildSha(): string {
  const fromEnv = process.env.BUILD_SHA || process.env.VERCEL_GIT_COMMIT_SHA || process.env.GIT_COMMIT || process.env.SOURCE_COMMIT;
  if (fromEnv) return fromEnv.slice(0, 7);
  try {
    return execSync('git rev-parse --short=7 HEAD', { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || 'unknown';
  } catch {
    return 'unknown';
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: { BUILD_SHA: buildSha(), BUILD_TIME: new Date().toISOString() },
  // This repo sits inside another project that has its own package-lock.json.
  // Pin the root so Next/Turbopack never pick the parent folder.
  outputFileTracingRoot: path.resolve(__dirname),
  turbopack: { root: path.resolve(__dirname) },
  // Next's default bot list plus the AI, search and social bots, so those crawlers get the full HTML head before streaming.
  htmlLimitedBots: /[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight|Googlebot|GPTBot|ChatGPT-User|OAI-SearchBot|PerplexityBot|ClaudeBot|anthropic-ai|Bytespider/i,
  // ISR expire time in seconds (this is not a 300 s revalidate). Repository
  // content only changes on deploy, so keep prerendered pages in the cache
  // until the next deploy instead of evicting them after a week. The daily
  // audit kept hitting a cold cache miss on the location, FAQ and case-study
  // templates and measuring the full server render (7-10 s) as the response
  // time, because the old one-week window let those pages expire in place.
  expireTime: 31536000,
  // No remotePatterns: every image on the site is a local file served through
  // next/image (local /logos and /images paths), so no remote host is needed.
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      // Framework static assets are content-hashed, so they can be cached
      // immutably for a year in the browser and CDN.
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      // Images and fonts are long-lived static assets; cache them for a year.
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000' }],
      },
      {
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000' }],
      },
      // Other HTML pages. src/middleware.ts also sets the same 1-year CDN window on documents, because on this host the framework default can override these headers.
      {
        source: '/((?!api(?:/|$)|_next(?:/|$)|services(?:/|$)|locations(?:/|$)|.*\\..*).*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate, s-maxage=31536000, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/',
        headers: [{ key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' }],
      },
      {
        source: '/about/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/contact',
        headers: [{ key: 'Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/tools/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/case-studies',
        headers: [{ key: 'Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/case-studies/:slug',
        headers: [{ key: 'Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/blog/:path*',
        headers: [
          { key: 'Cache-Control', value: STATIC_TEMPLATE_CACHE },
          { key: 'CDN-Cache-Control', value: STATIC_TEMPLATE_CDN_CACHE },
        ],
      },
      {
        source: '/services/:path*',
        headers: [
          { key: 'Cache-Control', value: STATIC_SERVICE_LOCATION_CACHE },
          { key: 'CDN-Cache-Control', value: STATIC_SERVICE_LOCATION_CDN_CACHE },
        ],
      },
      {
        source: '/faq',
        headers: [{ key: 'Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/pricing',
        headers: [{ key: 'Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/industries/:slug',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=604800, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/industries/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, s-maxage=604800, stale-while-revalidate=604800, stale-if-error=86400' }],
      },
      {
        source: '/locations',
        headers: [
          { key: 'Cache-Control', value: STATIC_SERVICE_LOCATION_CACHE },
          { key: 'CDN-Cache-Control', value: STATIC_SERVICE_LOCATION_CDN_CACHE },
        ],
      },
      {
        source: '/locations/:path*',
        headers: [
          { key: 'Cache-Control', value: STATIC_SERVICE_LOCATION_CACHE },
          { key: 'CDN-Cache-Control', value: STATIC_SERVICE_LOCATION_CDN_CACHE },
        ],
      },
      // The keyword city pages and the city+service mesh are the slowest
      // templates in the audit. They are fully static, so let the CDN keep
      // them for the deploy lifetime and serve stale for a week while the edge revalidates.
      {
        source: '/locations/:slug',
        headers: [
          { key: 'Cache-Control', value: STATIC_SERVICE_LOCATION_CACHE },
          { key: 'CDN-Cache-Control', value: STATIC_SERVICE_LOCATION_CDN_CACHE },
        ],
      },
      {
        source: '/locations/:city/:service',
        headers: [
          { key: 'Cache-Control', value: STATIC_SERVICE_LOCATION_CACHE },
          { key: 'CDN-Cache-Control', value: STATIC_SERVICE_LOCATION_CDN_CACHE },
        ],
      },
      {
        source: '/locations/ai-development-company-in-vancouver',
        headers: [
          { key: 'Cache-Control', value: STATIC_SERVICE_LOCATION_CACHE },
          { key: 'CDN-Cache-Control', value: STATIC_SERVICE_LOCATION_CDN_CACHE },
        ],
      },
    ];
  },
  async redirects() {
    // Priority services moved from the /locations/<city>/<service> mesh to keyword URLs.
    // 301 the old mesh URLs so there is no duplicate content / cannibalization.
    const cityHubs = ['edmonton', 'toronto', 'vancouver', 'calgary', 'ottawa', 'montreal', 'winnipeg', 'halifax', 'victoria', 'saskatoon', 'kitchener', 'london-on', 'mississauga', 'hamilton', 'surrey', 'burnaby', 'regina', 'quebec-city', 'brampton', 'markham', 'windsor', 'kelowna', 'laval', 'gatineau'];
    const cityLandingRedirects = cityHubs.map(c => ({ source: `/locations/${c}`, destination: `/locations/software-development-company-in-${c}`, statusCode: 301 as const }));
    // Exact old French URLs still reported as 404 in Search Console. The generated
    // rules below cover most of them, but these explicit entries guarantee a single
    // 301 to a live English page even if a city or keyword is missing from a list.
    const legacyFrRedirects: { source: string; destination: string; statusCode: 301 }[] = [
      { source: '/fr/locations/saas-development-company-in-calgary', destination: '/locations/saas-development-company-in-calgary', statusCode: 301 },
      { source: '/fr/locations/winnipeg/digital-marketing', destination: '/services/digital-marketing/seo-services', statusCode: 301 },
      { source: '/fr/locations/quebec-city/digital-marketing', destination: '/services/digital-marketing/seo-services', statusCode: 301 },
      { source: '/fr/locations/web-development-company-in-winnipeg', destination: '/services/web-development', statusCode: 301 },
      { source: '/fr/locations/calgary/digital-marketing', destination: '/services/digital-marketing/seo-services', statusCode: 301 },
      { source: '/fr/locations/saas-development-company-in-hamilton', destination: '/services/saas-development', statusCode: 301 },
      { source: '/fr/locations/saas-development-company-in-kelowna', destination: '/services/saas-development', statusCode: 301 },
      { source: '/fr/locations/vancouver/cloud-devops', destination: '/services/cloud-devops', statusCode: 301 },
      { source: '/fr/locations/laval/product-design', destination: '/services/product-design', statusCode: 301 },
      { source: '/fr/locations/ai-development-company-in-burnaby', destination: '/services/ai-ml', statusCode: 301 },
      { source: '/fr/locations/app-development-company-in-vancouver', destination: '/services/mobile-app-development/vancouver', statusCode: 301 },
      // fr-ca hreflang alternates of the two blog posts Google reports as 4xx.
      // They go straight to the final service page in ONE hop, bypassing the
      // English blog post that itself 301s (no 2-hop redirect chain).
      { source: '/fr/blog/ai-development-companies-canada', destination: '/services/ai-ml', statusCode: 301 },
      { source: '/fr/blog/digital-marketing-cost-canada', destination: '/services/digital-marketing', statusCode: 301 },
    ];
    const priority: [string, string][] = [['ai-ml', 'ai-development'], ['saas-development', 'saas-development'], ['mobile-app-development', 'app-development'], ['web-development', 'web-development'], ['digital-marketing', 'seo'], ['product-design', 'ui-ux-design']];
    const mobileAppCities = new Set(['edmonton', 'calgary', 'toronto', 'vancouver']);
    const meshIndexCities = new Set(['edmonton', 'calgary', 'toronto', 'vancouver']);
    const demandSlugs = new Set(['ai-development-company-in-regina', 'app-development-company-in-victoria', 'app-development-company-in-brampton', 'ai-development-company-in-winnipeg']);
    // App-development keyword pages for those four cities canonicalise to
    // /services/mobile-app-development/<city> (owner decision), so point the 301s there.
    // Other cities land on /services/<svc> (indexable) unless the keyword page is
    // indexable (meshIndexCities) or in the demand list.
    const meshDestination = (c: string, svc: string, kw: string) =>
      kw === 'seo' ? '/services/digital-marketing/seo-services' : kw === 'app-development' && mobileAppCities.has(c) ? `/services/mobile-app-development/${c}` : meshIndexCities.has(c) || demandSlugs.has(`${kw}-company-in-${c}`) ? `/locations/${kw}-company-in-${c}` : `/services/${svc}`;
    const serviceCityMeshRedirects = cityHubs.flatMap(c => priority.map(([svc, kw]) => ({ source: `/locations/${c}/${svc}`, destination: meshDestination(c, svc, kw), statusCode: 301 as const })));
    // Niche services (blockchain-web3, ar-vr, game-development) are not in the priority
    // keyword list. For non-major cities, their /locations/<city>/<service> mesh pages
    // are not indexable and return errors. Redirect them to the core service page.
    const majorTechCities = new Set(['toronto', 'vancouver', 'montreal', 'calgary', 'edmonton', 'ottawa']);
    const nicheServices = ['blockchain-web3', 'ar-vr', 'game-development'] as const;
    const nicheMeshRedirects = cityHubs
      .filter(c => !majorTechCities.has(c))
      .flatMap(c => nicheServices.map(svc => ({ source: `/locations/${c}/${svc}`, destination: `/services/${svc}`, statusCode: 301 as const })));
    const frNicheMeshRedirects = cityHubs
      .filter(c => !majorTechCities.has(c))
      .flatMap(c => nicheServices.map(svc => ({ source: `/fr/locations/${c}/${svc}`, destination: `/services/${svc}`, statusCode: 301 as const })));
    // /fr versions of the same rules, pointing straight at the final keyword URLs so
    // old French URLs redirect in ONE hop instead of chaining through /fr/:path*
    // (e.g. /fr/locations/calgary/digital-marketing -> /locations/seo-company-in-calgary).
    const legacyFrSources = new Set(legacyFrRedirects.map(({ source }) => source));
    const frServiceCityMeshRedirects = cityHubs.flatMap(c => priority.map(([svc, kw]) => ({ source: `/fr/locations/${c}/${svc}`, destination: meshDestination(c, svc, kw), statusCode: 301 as const }))).filter(({ source }) => !legacyFrSources.has(source));
    const frCityLandingRedirects = cityHubs.map(c => ({ source: `/fr/locations/${c}`, destination: `/locations/software-development-company-in-${c}`, statusCode: 301 as const }));
    const frKeywordRedirects = cityHubs.flatMap(c => priority.map(([svc, kw]) => ({ source: `/fr/locations/${kw}-company-in-${c}`, destination: meshDestination(c, svc, kw), statusCode: 301 as const }))).filter(({ source }) => !legacyFrSources.has(source));
    const legacyCityShortRedirects = cityHubs.flatMap(c => [...(mobileAppCities.has(c) ? [] : [{ source: `/mobile-app-development-${c}`, destination: demandSlugs.has(`app-development-company-in-${c}`) ? `/locations/app-development-company-in-${c}` : '/services/mobile-app-development', statusCode: 301 as const }]), { source: `/web-development-${c}`, destination: meshIndexCities.has(c) ? `/locations/web-development-company-in-${c}` : '/services/web-development', statusCode: 301 as const }]);
    const explicitRootSources = new Set(['edmonton', 'toronto', 'vancouver', 'calgary', 'ottawa', 'montreal'].map(c => `/software-development-company-in-${c}`).concat(['edmonton', 'toronto', 'vancouver', 'calgary'].map(c => `/web-development-company-in-${c}`)));
    const legacyRootKeywordRedirects = cityHubs.flatMap(c => [{ source: `/software-development-company-in-${c}`, destination: `/locations/software-development-company-in-${c}`, permanent: true }, { source: `/web-development-company-in-${c}`, destination: meshIndexCities.has(c) ? `/locations/web-development-company-in-${c}` : '/services/web-development', permanent: true }]).filter(r => !explicitRootSources.has(r.source));
    return [
      // /services/web-development/saas-platforms merged into /services/saas-development (owner decision).
      { source: '/services/web-development/saas-platforms', destination: '/services/saas-development', statusCode: 301 as const },
      // /services/product-design/brand-identity merged into /services/branding (owner decision).
      { source: '/services/product-design/brand-identity', destination: '/services/branding', statusCode: 301 as const },
      // The old French locale (/fr/*) no longer exists; 301 to the English pages.
      // Destinations never start with /fr, so this cannot loop.
      { source: '/fr', destination: '/', statusCode: 301 as const },
      // Trailing-slash variant of the French homepage, in one hop (the :path*
      // catch-all below can be ambiguous about an empty path after the slash).
      { source: '/fr/', destination: '/', statusCode: 301 as const },
      // /fr mesh + landing + keyword rules go BEFORE the generic /fr/:path* catch-all
      // so old French URLs land on the final keyword URL in one hop (no 2-hop chain).
      ...legacyFrRedirects,
      ...frServiceCityMeshRedirects,
      ...frCityLandingRedirects,
      ...frKeywordRedirects,
      ...frNicheMeshRedirects,
      { source: '/fr/:path*', destination: '/:path*', statusCode: 301 as const },
      ...serviceCityMeshRedirects,
      ...nicheMeshRedirects,
      // City landing pages live at keyword URLs; 301 the bare /locations/<city> paths.
      // Exact path only, so the /locations/<city>/<service> mesh is unaffected.
      ...cityLandingRedirects,
      // WWW to non-www redirect (handles both http and https from www)
      {
        source: '/:path*',
        destination: 'https://mapletechlabs.ca/:path*',
        permanent: true,
        has: [
          {
            type: 'host',
            value: 'www.mapletechlabs.ca',
          },
        ],
      },
      // Legacy modernization lives under the software-development hub.
      { source: '/services/software-development/mvp-development', destination: '/services/saas-development/saas-mvp-development', statusCode: 301 as const },
      // Old root-level slugs -> final keyword URLs (one hop, no chains)
      { source: '/software-development-company-in-edmonton', destination: '/locations/software-development-company-in-edmonton', permanent: true },
      { source: '/software-development-company-in-toronto', destination: '/locations/software-development-company-in-toronto', permanent: true },
      { source: '/software-development-company-in-vancouver', destination: '/locations/software-development-company-in-vancouver', permanent: true },
      { source: '/software-development-company-in-calgary', destination: '/locations/software-development-company-in-calgary', permanent: true },
      { source: '/software-development-company-in-ottawa', destination: '/locations/software-development-company-in-ottawa', permanent: true },
      { source: '/software-development-company-in-montreal', destination: '/locations/software-development-company-in-montreal', permanent: true },
      { source: '/app-development-company-in-edmonton', destination: '/services/mobile-app-development/edmonton', permanent: true },
      { source: '/app-development-company-in-toronto', destination: '/services/mobile-app-development/toronto', permanent: true },
      { source: '/app-development-company-in-vancouver', destination: '/services/mobile-app-development/vancouver', permanent: true },
      { source: '/app-development-company-in-calgary', destination: '/services/mobile-app-development/calgary', permanent: true },
      { source: '/web-development-company-in-edmonton', destination: '/locations/web-development-company-in-edmonton', permanent: true },
      { source: '/web-development-company-in-toronto', destination: '/locations/web-development-company-in-toronto', permanent: true },
      { source: '/web-development-company-in-vancouver', destination: '/locations/web-development-company-in-vancouver', permanent: true },
      { source: '/web-development-company-in-calgary', destination: '/locations/web-development-company-in-calgary', permanent: true },
      { source: '/digital-marketing-company-in-edmonton', destination: '/services/digital-marketing', permanent: true },
      { source: '/digital-marketing-company-in-toronto', destination: '/services/digital-marketing', permanent: true },
      { source: '/digital-marketing-company-in-vancouver', destination: '/services/digital-marketing', permanent: true },
      { source: '/digital-marketing-company-in-calgary', destination: '/services/digital-marketing', permanent: true },
      { source: '/seo-company-in-edmonton', destination: '/services/digital-marketing/seo-services', permanent: true },
      { source: '/seo-company-in-toronto', destination: '/services/digital-marketing/seo-services', permanent: true },
      { source: '/seo-company-in-vancouver', destination: '/services/digital-marketing/seo-services', permanent: true },
      { source: '/seo-company-in-calgary', destination: '/services/digital-marketing/seo-services', permanent: true },
      { source: '/ui-ux-design-company-in-edmonton', destination: '/locations/ui-ux-design-company-in-edmonton', permanent: true },
      { source: '/ui-ux-design-company-in-toronto', destination: '/locations/ui-ux-design-company-in-toronto', permanent: true },
      { source: '/ui-ux-design-company-in-vancouver', destination: '/locations/ui-ux-design-company-in-vancouver', permanent: true },
      { source: '/ui-ux-design-company-in-calgary', destination: '/locations/ui-ux-design-company-in-calgary', permanent: true },
      { source: '/ai-development-company-in-edmonton', destination: '/locations/ai-development-company-in-edmonton', permanent: true },
      { source: '/ai-development-company-in-toronto', destination: '/locations/ai-development-company-in-toronto', permanent: true },
      { source: '/ai-development-company-in-vancouver', destination: '/locations/ai-development-company-in-vancouver', permanent: true },
      { source: '/ai-development-company-in-calgary', destination: '/locations/ai-development-company-in-calgary', permanent: true },
      // ── Legacy URLs reported as 404 in Google Search Console (16 URLs) ──
      // These are indexed leftovers from the previous WordPress/.com site.
      // Each 301s to its closest current equivalent so the link equity is kept
      // and the "Not found (404)" report drains instead of growing.
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/contacts', destination: '/contact', statusCode: 301 as const },
      { source: '/kontakt', destination: '/contact', statusCode: 301 as const },
      { source: '/mobile-app-development', destination: '/services/mobile-app-development', permanent: true },
      { source: '/mobile-app-development-in-edmonton', destination: '/services/mobile-app-development/edmonton', permanent: true },
      { source: '/custom-android-apps-2', destination: '/services/mobile-app-development/android-app-development', permanent: true },
      { source: '/react-native-app-development-company', destination: '/services/mobile-app-development/react-native-apps', permanent: true },
      { source: '/services/blockchain', destination: '/services/blockchain-web3', permanent: true },
      { source: '/services/ui-ux-design', destination: '/services/product-design', permanent: true },
      { source: '/services/saas-development/saas-development/multi-tenant', destination: '/services/saas-development/multi-tenant-architecture', permanent: true },
      { source: '/app-development-company-in-saskatchewan-2', destination: '/services/mobile-app-development', permanent: true },
      { source: '/software-development-company-in-red-deer', destination: '/locations/software-development-company-in-edmonton', permanent: true },
      // Vertical landing pages from the old site → nearest industry or service page
      { source: '/fintech-app-development-company', destination: '/industries/fintech', permanent: true },
      { source: '/insuretech-app-development-company', destination: '/industries/fintech', permanent: true },
      { source: '/education-app-development-company', destination: '/industries/edtech', permanent: true },
      { source: '/construction-app-development-company', destination: '/services/mobile-app-development', permanent: true },
      { source: '/hospitality-app-development-company', destination: '/services/mobile-app-development', permanent: true },
      { source: '/travel-app-development-company', destination: '/services/mobile-app-development', permanent: true },
      { source: '/sports-app-development-company', destination: '/services/mobile-app-development', permanent: true },
      // Location URLs that error: 301 to the closest working page.
      { source: '/locations/toronto/game-development', destination: '/services/game-development', permanent: true },
      { source: '/locations/saas-development-company-in-windsor', destination: '/locations/software-development-company-in-windsor', permanent: true },
      // Old .com domain paths (catch common patterns)
      // Explicit city rules go before the :city catch-all so these 301 in one hop to the
      // canonical app-development city pages instead of the /locations mesh URL.
      { source: '/mobile-app-development-edmonton', destination: '/services/mobile-app-development/edmonton', permanent: true },
      { source: '/mobile-app-development-calgary', destination: '/services/mobile-app-development/calgary', permanent: true },
      { source: '/mobile-app-development-toronto', destination: '/services/mobile-app-development/toronto', permanent: true },
      { source: '/mobile-app-development-vancouver', destination: '/services/mobile-app-development/vancouver', permanent: true },
      ...legacyCityShortRedirects,
      ...legacyRootKeywordRedirects,
      { source: '/mobile-app-development-:city', destination: '/locations/app-development-company-in-:city', permanent: true },
      { source: '/web-development-:city', destination: '/locations/web-development-company-in-:city', permanent: true },
      { source: '/software-development-:city', destination: '/locations/software-development-company-in-:city', permanent: true },
      // 4xx blog posts -> closest live service pages (owner decision)
      { source: '/blog/ai-development-companies-canada', destination: '/services/ai-ml', permanent: true },
      { source: '/blog/digital-marketing-cost-canada', destination: '/services/digital-marketing', permanent: true },
    ];
  },
};

export default nextConfig;
