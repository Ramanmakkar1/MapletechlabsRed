import { Metadata } from 'next';
import PageClient from './PageClient';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { getCaseStudyBreadcrumbs } from '@/data/breadcrumbs';
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { caseStudyMedia } from '@/data/media';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const NAME = 'HIPAA-Compliant Telehealth Platform';
const TITLE = 'Telehealth Platform Case Study: 200K+ Patient Sessions';
const DESCRIPTION = 'Mapletech Labs built a HIPAA-compliant telehealth platform with 200K+ patient sessions and 99.97% uptime for a leading Canadian healthcare provider.';
const SLUG = 'healthcare-telehealth';
const DATE = '2026-03-14';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: `https://mapletechlabs.ca/case-studies/${SLUG}`,
    type: 'article',
  },
  alternates: {
    canonical: canonicalUrl(`/case-studies/${SLUG}`),
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `https://mapletechlabs.ca/case-studies/${SLUG}#article`,
  isPartOf: { '@id': 'https://mapletechlabs.ca/#website' },
  inLanguage: 'en-CA',
  headline: NAME,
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
    { '@type': 'Service', name: 'Mobile App Development', url: 'https://mapletechlabs.ca/services/mobile-app-development' },
    { '@type': 'Service', name: 'Web Development', url: 'https://mapletechlabs.ca/services/web-development' },
    { '@type': 'Service', name: 'App Development in Calgary', url: 'https://mapletechlabs.ca/services/mobile-app-development/calgary' },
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
