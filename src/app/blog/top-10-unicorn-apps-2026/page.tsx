import { BLOG_AUTHOR, BLOG_IMAGE } from '@/lib/seo/business';
import { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { getBlogBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { seoTitle, ogTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'Unicorn Apps 2026: Top 10 Growth Stories for Founders';
const DESCRIPTION =
  'Top 10 unicorn apps of 2026: how each mobile product reached a $1B valuation, and the growth, AI and onboarding lessons founders can apply today.';
const SLUG = 'top-10-unicorn-apps-2026';
const DATE = '2026-01-15';
const H1 = 'Top 10 Unicorn Apps of 2026';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    type: 'article',
    publishedTime: DATE,
    modifiedTime: '2026-01-22',
    url: `https://mapletechlabs.ca/blog/${SLUG}`,
  },
  alternates: {
    canonical: canonicalUrl(`/blog/${SLUG}`),
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: H1,
  isPartOf: { '@id': 'https://mapletechlabs.ca/#website' },
  description: DESCRIPTION,
  datePublished: DATE,
  dateModified: '2026-01-22',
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
};

export default function Page() {
  const breadcrumbs = getBlogBreadcrumbs(TITLE, SLUG);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      <PageClient />
    </>
  );
}
