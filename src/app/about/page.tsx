import type { Metadata } from 'next';
import PageClient from './PageClient';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { canonicalUrl } from '@/lib/seo/canonical';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { seoTitle } from '@/lib/seo/title';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

// OWNER DECISION (Raman): the About page meta and PageClient stats say '300+ projects, 150+ engineers'. src/lib/seo/schema.ts organizationSchema, llms.txt, llms-full.txt and about/raman-makkar/PageClient.tsx say '500+ projects, 25+ engineers'. Both are kept until the owner confirms which figures are current.
const TITLE = 'About Mapletech Labs: Edmonton Software Developers';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: 'Mapletech Labs is a Canadian software development company. 300+ projects delivered, 150+ engineers, serving clients in 12 countries. Meet our team today.',
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: TITLE,
    description: 'Mapletech Labs is a Canadian software development company. 300+ projects delivered, 150+ engineers, serving clients in 12 countries. Meet our team today.',
    url: 'https://mapletechlabs.ca/about',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/about'),
  },
};

export default function Page() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${canonicalUrl('/about')}#aboutpage`,
        url: canonicalUrl('/about'),
        name: TITLE,
        description: metadata.description,
        mainEntity: { '@id': `${canonicalUrl('/')}#organization` },
        about: { '@id': `${canonicalUrl('/')}#organization` },
        isPartOf: { '@id': `${canonicalUrl('/')}#website` },
        inLanguage: 'en-CA',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(aboutSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { position: 1, name: 'Home', item: canonicalUrl('/') },
          { position: 2, name: 'About', item: canonicalUrl('/about') },
        ]}
      />
      <PageClient />
    </>
  );
}
