import type { Metadata } from 'next';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { localServiceSchema } from '@/lib/seo/business';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import cityDescription from '@/lib/seo/city-meta';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

export const dynamic = 'force-static';
export const revalidate = 31536000;

export const metadata: Metadata = {
  title: 'Software Development Company in Brampton',
  description: cityDescription('Brampton', 'Ontario', 'Greater Toronto Area businesses'),
  openGraph: {
    title: 'Software Development Company in Brampton | Mapletech Labs',
    description: cityDescription('Brampton', 'Ontario', 'Greater Toronto Area businesses'),
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-brampton',
    type: 'website',
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
  },
  alternates: { canonical: canonicalUrl('/locations/software-development-company-in-brampton') },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  ...localServiceSchema({
    cityName: 'Brampton',
    provinceName: 'Ontario',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-brampton',
    serviceType: ['Web Development', 'Mobile App Development', 'AI & Machine Learning', 'Cloud & DevOps', 'SaaS Development', 'Digital Marketing'],
  }),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(localBusinessSchema) }} />
      <PageClient />
    </>
  );
}
