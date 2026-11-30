import type { Metadata } from 'next';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { localServiceSchema, citySoftwareServiceNode } from '@/lib/seo/business';
import cityDescription from '@/lib/seo/city-meta';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';
import { safeJsonLd } from '@/lib/seo/jsonLd';

export const dynamic = 'force-static';
export const revalidate = 31536000;

const TITLE = 'Software Development Company in Mississauga';

export const metadata: Metadata = {
  title: TITLE,
  description: cityDescription('Mississauga', 'Ontario', 'Greater Toronto Area teams'),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    title: ogTitle(TITLE),
    description: cityDescription('Mississauga', 'Ontario', 'Greater Toronto Area teams'),
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-mississauga',
    type: 'website',
    images: DEFAULT_OG_IMAGES,
  },
  alternates: { canonical: canonicalUrl('/locations/software-development-company-in-mississauga') },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  ...localServiceSchema({
    cityName: 'Mississauga',
    provinceName: 'Ontario',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-mississauga',
    serviceType: ['Web Development', 'Mobile App Development', 'AI & Machine Learning', 'Cloud & DevOps', 'SaaS Development', 'Digital Marketing'],
  }),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  ...citySoftwareServiceNode({cityName:'Mississauga',provinceName:'Ontario',url:'https://mapletechlabs.ca/locations/software-development-company-in-mississauga',description:cityDescription('Mississauga','Ontario','Greater Toronto Area teams')})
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
