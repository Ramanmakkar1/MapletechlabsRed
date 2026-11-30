import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getIndustryBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'Enterprise Software Development Company in Canada';
const DESCRIPTION = 'Enterprise and manufacturing software development in Canada by Mapletech Labs: ERP, CRM, workflow automation and BI, built secure and ready to scale.';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle('Enterprise Software Development in Canada'),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/industries/enterprise',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/industries/enterprise'),
  },
};

export default function Page() {
  const breadcrumbs = getIndustryBreadcrumbs('Enterprise', 'enterprise');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name="Enterprise Software Development"
        description={seoDescription(DESCRIPTION)}
        url={'https://mapletechlabs.ca/industries/enterprise'}
        serviceType={'Enterprise and manufacturing software development'}
      />
      <PageClient />
    </>
  );
}
