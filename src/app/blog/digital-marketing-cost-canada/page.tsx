import { BLOG_AUTHOR, BLOG_IMAGE } from '@/lib/seo/business';
import { Metadata } from 'next';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';
import PageClient from './PageClient';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { getBlogBreadcrumbs } from '@/data/breadcrumbs';
import { canonicalUrl } from '@/lib/seo/canonical';
import { seoTitle, ogTitle } from '@/lib/seo/title';
import { blogDescription, blogTitle } from '@/lib/seo/blog';
import { safeJsonLd } from '@/lib/seo/jsonLd';

// Render this guide at build time so the route is served as static HTML and
// cannot fall back to a per-request render.
export const dynamic = 'force-static';
export const revalidate = false;
export const fetchCache = 'force-cache';

const TITLE = 'Digital Marketing Cost in Canada 2026: Real CAD Ranges';
const KEYWORD = 'Digital Marketing Cost';
const SUMMARY = 'A transparent breakdown of digital marketing costs across every channel in Canada for 2026, so you can budget wisely and avoid overpaying or underspending.';
const DESCRIPTION = 'Digital marketing cost in Canada for 2026: compare CAD ranges for SEO, Google Ads, social media and content, plus quote factors and budgeting tips.';
const META_TITLE = blogTitle(TITLE, KEYWORD, SUMMARY);
const META_DESCRIPTION = blogDescription(DESCRIPTION, SUMMARY);
const SLUG = 'digital-marketing-cost-canada';
const DATE = '2026-03-10';
const MODIFIED = '2026-03-14';

export const metadata: Metadata = {
  title: seoTitle(META_TITLE),
  description: META_DESCRIPTION,
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(META_TITLE),
    description: META_DESCRIPTION,
    type: 'article',
    publishedTime: DATE,
    modifiedTime: MODIFIED,
    url: `https://mapletechlabs.ca/blog/${SLUG}`,
  },
  alternates: {
    canonical: canonicalUrl(`/blog/${SLUG}`),
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'How Much Does Digital Marketing Cost in Canada? (2026 Guide)',
  isPartOf: { '@id': 'https://mapletechlabs.ca/#website' },
  description: DESCRIPTION,
  datePublished: DATE,
  dateModified: MODIFIED,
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
  return (
    <>
      <BreadcrumbSchema items={getBlogBreadcrumbs(TITLE, SLUG)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <PageClient />
    </>
  );
}
