import type { Metadata } from 'next';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { localServiceSchema, citySoftwareServiceNode } from '@/lib/seo/business';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import cityDescription from '@/lib/seo/city-meta';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

export const dynamic = 'force-static';
export const revalidate = 31536000;
export const fetchCache = 'force-cache';

export const metadata: Metadata = {
  title: 'Software Development Company in Halifax',
  description: cityDescription('Halifax', 'Nova Scotia', 'Halifax businesses'),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: 'Software Development Company in Halifax | Mapletech Labs',
    description: cityDescription('Halifax', 'Nova Scotia', 'Halifax businesses'),
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-halifax',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/locations/software-development-company-in-halifax'),
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  ...localServiceSchema({
    cityName: 'Halifax',
    provinceName: 'Nova Scotia',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-halifax',
    serviceType: ['Web Development', 'Mobile App Development', 'AI & Machine Learning', 'Cloud & DevOps', 'SaaS Development', 'Digital Marketing'],
  }),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  ...citySoftwareServiceNode({
    cityName: 'Halifax',
    provinceName: 'Nova Scotia',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-halifax',
    description: cityDescription('Halifax', 'Nova Scotia', 'Halifax businesses'),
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
