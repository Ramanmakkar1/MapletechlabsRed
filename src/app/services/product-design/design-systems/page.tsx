import type { Metadata } from 'next';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getServiceBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'Design System Services in Canada: Figma and Storybook';
const DESCRIPTION = 'Design system services in Canada from an Edmonton-based team: Figma component libraries, Storybook docs and WCAG 2.1 accessibility. 50+ systems delivered.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    ...OG_SITE_DEFAULTS,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/services/product-design/design-systems',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/services/product-design/design-systems'),
  },
};

export default function Page() {
  const breadcrumbs = getServiceBreadcrumbs('product-design', 'design-systems');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name={'Design System Development'}
        description={DESCRIPTION}
        url={'https://mapletechlabs.ca/services/product-design/design-systems'}
      />
      <PageClient />
    </>
  );
}
