import { Metadata } from 'next';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { work } from '@/data/work';

const TITLE = 'Software Development Case Studies in Canada';
const DESCRIPTION = 'See how Mapletech Labs has helped Canadian businesses build scalable software. Real results from fintech, healthcare, e-commerce, and logistics projects.';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/case-studies',
    type: 'website',
    siteName: 'Mapletech Labs',
    locale: 'en_CA',
  },
  alternates: { canonical: canonicalUrl('/case-studies') },
};

const H1_NAMES: Record<string, string> = {
  'ecommerce-platform': 'Enterprise E-Commerce Platform',
  'logistics-platform': 'Real-Time Logistics & Fleet Management',
  'real-estate-portal': 'ML-Powered Real Estate Platform',
};

const caseStudies = work.map(w => ({ slug: w.slug, name: H1_NAMES[w.slug] ?? w.title }));

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl('/case-studies')}#collection`,
      url: canonicalUrl('/case-studies'),
      name: TITLE,
      description: DESCRIPTION,
      about: { '@id': 'https://mapletechlabs.ca/#organization' },
      isPartOf: { '@id': 'https://mapletechlabs.ca/#website' },
      inLanguage: 'en-CA',
      mainEntity: { '@id': `${canonicalUrl('/case-studies')}#list` },
      breadcrumb: { '@id': `${canonicalUrl('/case-studies')}#breadcrumb` },
    },
    {
      '@type': 'ItemList',
      '@id': `${canonicalUrl('/case-studies')}#list`,
      itemListElement: caseStudies.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        url: canonicalUrl(`/case-studies/${c.slug}`),
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl('/case-studies')}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Case Studies', item: canonicalUrl('/case-studies') },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <PageClient />
    </>
  );
}
