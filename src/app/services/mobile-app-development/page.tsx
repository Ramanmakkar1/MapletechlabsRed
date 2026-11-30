import type { Metadata } from 'next';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { serviceBreadcrumbSchema, serviceHubSchema } from '@/lib/seo/serviceHubSchema';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';
import { safeJsonLd } from '@/lib/seo/jsonLd';

const TITLE = 'Mobile App Development Company in Canada';
const DESCRIPTION = 'Mobile app development company in Canada: iOS, Android, Flutter and React Native apps from an Edmonton team, with 300+ apps shipped. Free consultation.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: DESCRIPTION,
    url: 'https://mapletechlabs.ca/services/mobile-app-development',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/services/mobile-app-development'),
  },
};

const serviceSchema = serviceHubSchema({
  slug: 'mobile-app-development',
  name: 'Mobile App Development',
  serviceType: 'Mobile App Development',
  description: DESCRIPTION,
});

const breadcrumbSchema = serviceBreadcrumbSchema({ slug: 'mobile-app-development', label: 'Mobile App Development' });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
      <PageClient />
    </>
  );
}
