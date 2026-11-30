import type { Metadata } from 'next';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { localServiceSchema, citySoftwareServiceNode } from '@/lib/seo/business';
import cityDescription from '@/lib/seo/city-meta';
import { ogTitle } from '@/lib/seo/title';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';
import { safeJsonLd } from '@/lib/seo/jsonLd';

export const dynamic = 'force-static';
export const revalidate = 31536000;

const TITLE = 'Software Development Company in Quebec City';

export const metadata: Metadata = {
  title: TITLE,
  description: cityDescription('Quebec City', 'Quebec', 'Quebec City organizations'),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: cityDescription('Quebec City', 'Quebec', 'Quebec City organizations'),
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-quebec-city',
    type: 'website',
  },
  alternates: { canonical: canonicalUrl('/locations/software-development-company-in-quebec-city') },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  ...localServiceSchema({
    cityName: 'Quebec City',
    provinceName: 'Quebec',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-quebec-city',
    serviceType: ['Web Development', 'Mobile App Development', 'AI & Machine Learning', 'Cloud & DevOps', 'SaaS Development', 'Digital Marketing'],
  }),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  ...citySoftwareServiceNode({
    cityName: 'Quebec City',
    provinceName: 'Quebec',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-quebec-city',
    description: cityDescription('Quebec City', 'Quebec', 'Quebec City organizations'),
  }),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }} />
      <PageClient />
    </>
  );
}
