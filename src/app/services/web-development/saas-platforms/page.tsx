import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getServiceBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { seoTitle, ogTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'SaaS Platform Development in Canada';
const DESCRIPTION = 'SaaS platform development in Canada: scalable multi-tenant software-as-a-service apps with billing, auth and dashboards. Get a free quote today.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/services/saas-development',
    type: 'website',
    ...OG_SITE_DEFAULTS,
  },
  alternates: {
    canonical: canonicalUrl('/services/saas-development'),
  },
};

export default function Page() {
  const breadcrumbs = getServiceBreadcrumbs('web-development', 'saas-platforms');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name={'SaaS Platform Development'}
        description={DESCRIPTION}
        url={'https://mapletechlabs.ca/services/web-development/saas-platforms'}
      />
      <PageClient />
    </>
  );
}
