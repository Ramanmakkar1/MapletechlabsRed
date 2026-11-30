import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getServiceBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { seoTitle, ogTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'Computer Vision Development in Canada';
const DESCRIPTION =
  'Computer vision development in Canada: image recognition, object detection, OCR and visual AI for enterprises. 40+ CV systems deployed by Mapletech Labs.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/services/ai-ml/computer-vision',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/services/ai-ml/computer-vision'),
  },
};

export default function Page() {
  const breadcrumbs = getServiceBreadcrumbs('ai-ml', 'computer-vision');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name={'Computer Vision Development'}
        description={DESCRIPTION}
        url={'https://mapletechlabs.ca/services/ai-ml/computer-vision'}
      />
      <PageClient />
    </>
  );
}
