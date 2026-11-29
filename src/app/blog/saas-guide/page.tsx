import { BLOG_AUTHOR, BLOG_IMAGE } from '@/lib/seo/business';
import { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { getBlogBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { seoTitle, ogTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { safeJsonLd } from '@/lib/seo/jsonLd';

const TITLE = 'SaaS Guide 2026: How to Build a Profitable SaaS Product';
const DESCRIPTION = 'From validating an idea to your first paying customers: a practical, Canadian founder\u2019s guide to building a profitable SaaS product in 2026.';
const SLUG = 'saas-guide';
const H1 = 'From Idea to MRR: How to Build a Profitable SaaS in 2026';
const DATE = '2026-01-08';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    type: 'article',
    publishedTime: DATE,
    url: `https://mapletechlabs.ca/blog/${SLUG}`,
  },
  alternates: {
    canonical: canonicalUrl(`/blog/${SLUG}`),
  },
  robots: { index: false, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: H1,
  description: DESCRIPTION,
  datePublished: DATE,
  dateModified: '2026-01-15',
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
