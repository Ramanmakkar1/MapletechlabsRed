import { Metadata } from 'next';
import PageClient from './PageClient';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { getCaseStudyBreadcrumbs } from '@/data/breadcrumbs';
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { caseStudyMedia } from '@/data/media';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const NAME = 'PCI DSS Payments API';
const TITLE = 'PCI DSS Payments API Case Study: 12M Transactions a Month';
const DESCRIPTION = 'How Mapletech Labs built PayBridge Solutions\' PCI DSS certified payments API, processing 12 million transactions a month securely and at scale.';

const SLUG = 'payments-api-platform';
const DATE = '2026-03-14';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/case-studies/payments-api-platform',
    type: 'article',
    images: DEFAULT_OG_IMAGES,
  },
  alternates: { canonical: canonicalUrl('/case-studies/payments-api-platform') },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `https://mapletechlabs.ca/case-studies/${SLUG}#article`,
  isPartOf: { '@id': 'https://mapletechlabs.ca/#website' },
  inLanguage: 'en-CA',
  headline: 'PCI DSS Payments API',
  description: DESCRIPTION,
  datePublished: DATE,
  dateModified: '2026-11-12',
  image: `https://mapletechlabs.ca${caseStudyMedia[SLUG].src}`,
  author: {
    '@type': 'Organization',
    '@id': 'https://mapletechlabs.ca/#organization',
    name: 'Mapletech Labs',
    url: 'https://mapletechlabs.ca',
  },
  publisher: {
    '@type': 'Organization',
    '@id': 'https://mapletechlabs.ca/#organization',
    name: 'Mapletech Labs',
    url: 'https://mapletechlabs.ca',
    logo: {
      '@type': 'ImageObject',
      url: 'https://mapletechlabs.ca/logo.png',
    },
  },
  about: [
    { '@type': 'Service', name: 'API & Backend Development', url: 'https://mapletechlabs.ca/services/web-development/api-backend' },
    { '@type': 'Service', name: 'SaaS Development', url: 'https://mapletechlabs.ca/services/saas-development' },
    { '@type': 'Service', name: 'Software Development in Ottawa', url: 'https://mapletechlabs.ca/locations/software-development-company-in-ottawa' },
  ],
  url: `https://mapletechlabs.ca/case-studies/${SLUG}`,
  mainEntityOfPage: `https://mapletechlabs.ca/case-studies/${SLUG}`,
};

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={getCaseStudyBreadcrumbs(NAME, SLUG)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <PageClient />
    </>
  );
}
