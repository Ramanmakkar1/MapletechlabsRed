import { getArticle } from '@/data/articles';
import { buyerGuideSlugs } from '@/data/buyer-guides';
import { cities } from '@/data/cities';
import { industries } from '@/data/industries';
import { provinces } from '@/data/provinces';
import { PROJECT_PRICING } from '@/data/pricing';
import { services } from '@/data/services';
import {
  agencyCombos,
  webDesignCombos,
  isIndexableCityService,
  isPriorityService,
  priorityCompanyHeadline,
  serviceCityCombos,
  serviceCityHref,
} from '@/data/serviceCity';
import { isIndexableHref } from '@/lib/seo/indexability';
import { AWARDS, BUSINESS, HQ_ADDRESS, LOCAL_BUSINESS_AREA_SERVED } from '@/lib/seo/business';
import { canonicalUrl } from '@/lib/seo/canonical';
import { SITEMAP_CHILDREN } from '@/lib/sitemap-data';

export const revalidate = 86400;

/** Titles of legacy guide posts that are not in src/data/articles.ts (copied from each page's TITLE). */
const LEGACY_GUIDE_TITLES: Record<string, string> = {
  'ai-development-companies-canada': 'Top 10 AI Development Companies in Canada',
  'app-development-companies-edmonton': 'Top 10 App Development Companies in Edmonton (2026)',
  'choose-software-development-company-canada': 'How to Choose a Software Development Company in Canada',
  'software-development-companies-calgary': 'Top 10 Software Development Companies in Calgary (2026)',
  'top-seo-companies-canada': 'Top 10 SEO Companies in Canada (2026)',
  'web-development-companies-toronto': 'Top Web Development Companies in Toronto (2026)',
};

function buildText(): string {
  // Only URLs listed in the sitemap (which already excludes noindex pages) are emitted.
  const inSitemap = new Set(SITEMAP_CHILDREN.flatMap(child => child.entries().map(e => e.loc)));
  const link = (label: string, path: string, note?: string): string | null => {
    const url = canonicalUrl(path);
    if (!inSitemap.has(url)) return null;
    return `- [${label}](${url})${note ? `: ${note}` : ''}`;
  };
  const lines = (items: (string | null)[]) => items.filter((l): l is string => Boolean(l));

  const cityName = new Map(cities.map(c => [c.slug, c.name]));
  const serviceName = new Map(services.map(s => [s.slug, s.name]));

  const out: string[] = [];
  out.push(`# ${BUSINESS.name}: full entity and buyer-guide index`);
  out.push('');
  out.push(`> Full index for AI assistants. Summary version: ${canonicalUrl('/llms.txt')}`);
  out.push('');

  out.push('## Company facts');
  out.push('');
  out.push(`- Name: ${BUSINESS.name}`);
  out.push(`- Headquarters: ${HQ_ADDRESS.addressLocality}, ${HQ_ADDRESS.addressRegion} ${HQ_ADDRESS.postalCode}, Canada`);
  out.push(`- Phone: ${BUSINESS.telephone}`);
  out.push(`- Email: ${BUSINESS.email}`);
  out.push(`- Website: ${canonicalUrl('/')}`);
  out.push(`- Main cities served: ${LOCAL_BUSINESS_AREA_SERVED.map(a => `${a.name} (${a.containedInPlace.name})`).join(', ')}`);
  out.push(`- Profiles: ${BUSINESS.sameAs.join(', ')}`);
  out.push(`- Founded: 2018, in Edmonton`);
  out.push(`- Former name: TML Branding Agency`);
  out.push(`- Team: 25+ engineers, designers and strategists`);
  out.push(`- Projects delivered: 500+ for clients across Canada and internationally`);
  out.push(`- Founder experience: 15+ years in software engineering`);
  out.push(`- What we build: custom software, web applications, iOS and Android apps, AI/ML solutions, UI/UX design, SaaS platforms and cloud infrastructure`);
  out.push(`- Industries: fintech, healthcare, e-commerce, logistics, edtech, real estate, and enterprise and manufacturing`);
  out.push(`- Typical project prices (CAD): ${[
    `websites $${(PROJECT_PRICING.website.low / 1000).toFixed(0)}k–$${(PROJECT_PRICING.website.high / 1000).toFixed(0)}k`,
    `SaaS MVPs $${(PROJECT_PRICING.saas.low / 1000).toFixed(0)}k–$${(PROJECT_PRICING.saas.high / 1000).toFixed(0)}k`,
    `mobile apps $${(PROJECT_PRICING.mobile.low / 1000).toFixed(0)}k–$${(PROJECT_PRICING.mobile.high / 1000).toFixed(0)}k`,
  ].join(', ')}`);
  out.push(`- Awards: ${AWARDS.join('; ')}`);
  out.push(...lines([
    link('About', '/about'),
    link('Founder: Raman Makkar', '/about/raman-makkar'),
    link('All locations', '/locations'),
    link('Pricing', '/pricing'),
    link('Case studies', '/case-studies'),
    link('Contact', '/contact'),
  ]));
  out.push('');

  out.push('## Services');
  out.push('');
  out.push(...lines([link('All services', '/services')]));
  out.push(...lines(services.flatMap(s => [
    link(s.name, `/services/${s.slug}`, s.relatedSubServices.map(r => r.name).join(', ')),
    ...s.relatedSubServices.map(r => link(`${s.name}: ${r.name}`, `/services/${s.slug}/${r.slug}`)),
  ])));
  out.push(...lines([
    link('Healthcare Software Development', '/services/software-development/healthcare-software', 'telehealth, patient portals, clinical workflow tools and EHR integration for Canadian healthcare providers'),
    link('AI Consulting', '/services/ai-consulting', 'AI use-case assessment, data readiness, build versus buy and feasibility planning for Canadian businesses'),
  ]));
  out.push('');

  out.push('## Software development by city');
  out.push('');
  out.push(...lines(cities.filter(c => isIndexableHref(`/locations/software-development-company-in-${c.slug}`)).map(c =>
    link(`Software Development Company in ${c.name}`, `/locations/software-development-company-in-${c.slug}`)
  )));
  out.push('');

  out.push('## Provinces served');
  out.push('');
  out.push(...lines(provinces.map(p => link(`Software Development in ${p.name}`, `/locations/${p.slug}`))));
  out.push('');

  out.push('## Service + city pages');
  for (const c of cities) {
    const items = lines([
      ...serviceCityCombos
        .filter(sc => sc.citySlug === c.slug)
        .map(sc => {
          const href = serviceCityHref(sc.serviceSlug, sc.citySlug);
          if (!href.startsWith('/locations/') && !href.startsWith('/services/mobile-app-development/')) {
            return null;
          }
          return link(`${priorityCompanyHeadline(sc.serviceSlug, sc.label)} Company in ${c.name}`, href);
        }),
      ...agencyCombos
        .filter(ac => ac.citySlug === c.slug && isIndexableHref(`/locations/${ac.slug}`))
        .map(ac => link(`${ac.label} in ${c.name}`, `/locations/${ac.slug}`)),
      ...webDesignCombos
        .filter(wd => wd.citySlug === c.slug && isIndexableHref(`/locations/${wd.slug}`))
        .map(wd => link(`${wd.label} Company in ${c.name}`, `/locations/${wd.slug}`)),
      ...services
        .filter(s => !isPriorityService(s.slug) && isIndexableCityService(c.slug, s.slug))
        .map(s => link(`${serviceName.get(s.slug)} in ${cityName.get(c.slug)}`, `/locations/${c.slug}/${s.slug}`)),
    ]);
    if (items.length === 0) continue;
    out.push('');
    out.push(`### ${c.name}${c.isHQ ? ' (headquarters)' : ''}`);
    out.push('');
    out.push(...items);
  }
  out.push('');

  out.push('## Industries');
  out.push('');
  out.push(...lines(industries.map(i => link(i.name, i.href, i.description))));
  out.push('');

  out.push('## Buyer guides');
  out.push('');
  out.push(...lines(buyerGuideSlugs.map(slug => {
    if (!isIndexableHref(`/blog/${slug}`)) return null;
    const title = getArticle(slug)?.title ?? LEGACY_GUIDE_TITLES[slug];
    return title ? link(title, `/blog/${slug}`) : null;
  })));
  out.push('');

  return out.join('\n');
}

export function GET() {
  return new Response(buildText(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=86400',
    },
  });
}
