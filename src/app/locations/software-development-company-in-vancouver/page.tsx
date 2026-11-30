import type { Metadata } from 'next';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { localServiceSchema, citySoftwareServiceNode } from '@/lib/seo/business';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

export const dynamic = 'force-static';
export const revalidate = 31536000;

const DESCRIPTION = 'Leading software development company in Vancouver. Custom apps, enterprise systems, AI integration. 500+ page-one rankings. Free consultation.';

export const metadata: Metadata = {
  title: 'Software Development Company in Vancouver',
  description: DESCRIPTION,
  openGraph: {
    title: 'Software Development Company in Vancouver | Mapletech Labs',
    description: DESCRIPTION,
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-vancouver',
    type: 'website',
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
  },
  alternates: {
    canonical: canonicalUrl('/locations/software-development-company-in-vancouver'),
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  ...localServiceSchema({
    cityName: 'Vancouver',
    provinceName: 'British Columbia',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-vancouver',
    serviceType: ['Web Development', 'Mobile App Development', 'AI & Machine Learning', 'Cloud & DevOps', 'SaaS Development', 'Digital Marketing'],
  }),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  ...citySoftwareServiceNode({
    cityName: 'Vancouver',
    provinceName: 'British Columbia',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-vancouver',
    description: DESCRIPTION,
  }),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd([localBusinessSchema, serviceSchema]) }} />
      <PageClient />
    </>
  );
}
