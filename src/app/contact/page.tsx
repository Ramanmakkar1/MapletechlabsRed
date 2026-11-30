import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import Footer from '@/components/Footer';

const ContactPage = dynamic(() => import('@/components/ContactPage'), {
  loading: () => <div aria-hidden="true" style={{ minHeight: 720 }} />,
});
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { BUSINESS, localBusinessNode } from '@/lib/seo/business';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';
import { services } from '@/data/services';
import { cities } from '@/data/cities';
import { SERVICE_PROJECT_TYPE } from '@/lib/enquiryContext';

// Allowlists for ?service=&city= enquiry context (validated client-side in ContactPage).
const SERVICE_OPTIONS = services.filter(s => s.slug in SERVICE_PROJECT_TYPE).map(s => ({ slug: s.slug, name: s.name }));
const CITY_OPTIONS = cities.map(c => ({ slug: c.slug, name: c.name }));

const TITLE = 'Contact a Software Development Company in Edmonton';
const DESCRIPTION = 'Book a free project consultation with Mapletech Labs, an Edmonton, Canada software development company. A senior engineer replies within one working day.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/contact',
    type: 'website',
    images: DEFAULT_OG_IMAGES,
  },
  alternates: {
    canonical: canonicalUrl('/contact'),
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${canonicalUrl('/contact')}#contactpage`,
  url: canonicalUrl('/contact'),
  name: TITLE,
  description: DESCRIPTION,
  about: { '@id': 'https://mapletechlabs.ca/#organization' },
  isPartOf: { '@id': 'https://mapletechlabs.ca/#website' },
  inLanguage: 'en-CA',
  mainEntity: {
    ...localBusinessNode(),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: BUSINESS.telephone,
        areaServed: 'CA',
        availableLanguage: ['English', 'French'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: BUSINESS.email,
        areaServed: 'CA',
        availableLanguage: ['English', 'French'],
      },
    ],
  },
};

export default function ContactRoute() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <ContactPage serviceOptions={SERVICE_OPTIONS} cityOptions={CITY_OPTIONS} />
      </main>
      <BreadcrumbSchema items={[
        { position: 1, name: 'Home', item: canonicalUrl('/') },
        { position: 2, name: 'Contact', item: canonicalUrl('/contact') },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(contactSchema) }} />
      <Footer />
    </>
  );
}
