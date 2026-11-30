import { BLOG_AUTHOR, BLOG_IMAGE } from '@/lib/seo/business';
import { Metadata } from 'next';
import PageClient from './PageClient';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { getBlogBreadcrumbs } from '@/data/breadcrumbs';
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'Website Cost in Canada 2026: Pricing Guide | Mapletech Labs';
const DESCRIPTION = 'Website development cost in Canada for 2026: CAD price ranges by project type, the cost drivers behind them, and budget tips to use before you build.';
const SLUG = 'website-cost-canada';
const DATE = '2026-01-22';
const H1 = 'How Much Does a Custom Website Cost in Canada? (2026 Pricing Guide)';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    type: 'article',
    publishedTime: DATE,
    modifiedTime: '2026-02-01',
    url: `https://mapletechlabs.ca/blog/${SLUG}`,
    images: DEFAULT_OG_IMAGES,
    ...OG_SITE_DEFAULTS,
  },
  alternates: {
    canonical: canonicalUrl(`/blog/${SLUG}`),
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: H1,
  description: DESCRIPTION,
  datePublished: DATE,
  dateModified: '2026-02-01',
  author: BLOG_AUTHOR,
  image: BLOG_IMAGE,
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
  url: `https://mapletechlabs.ca/blog/${SLUG}`,
  mainEntityOfPage: `https://mapletechlabs.ca/blog/${SLUG}`,
  '@id': `https://mapletechlabs.ca/blog/${SLUG}#article`,
  isPartOf: { '@id': 'https://mapletechlabs.ca/#website' },
};

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={getBlogBreadcrumbs('How Much Does a Custom Website Cost in Canada?', SLUG)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <PageClient />
    </>
  );
}
