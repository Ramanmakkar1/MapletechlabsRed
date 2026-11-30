import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getIndustryBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'Logistics Software Development Company in Canada';
const DESCRIPTION = 'Logistics software development in Canada by Mapletech Labs: supply chain software, fleet management, route optimization and real-time shipment tracking.';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle('Logistics Software Development in Canada'),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/industries/logistics',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/industries/logistics'),
  },
};

export default function Page() {
  const breadcrumbs = getIndustryBreadcrumbs('Logistics', 'logistics');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name="Logistics Software Development"
        serviceType="Logistics Software Development"
        description={seoDescription(DESCRIPTION)}
        url={'https://mapletechlabs.ca/industries/logistics'}
      />
      <PageClient />
    </>
  );
}
