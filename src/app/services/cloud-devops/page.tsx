import type { Metadata } from 'next';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { serviceBreadcrumbSchema, serviceHubSchema } from '@/lib/seo/serviceHubSchema';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';
import { safeJsonLd } from '@/lib/seo/jsonLd';

const TITLE = 'Cloud & DevOps Services Company in Canada';
const DESCRIPTION = 'Cloud and DevOps services in Canada: AWS architecture, Kubernetes, CI/CD pipelines and infrastructure as code. Get a free infrastructure audit.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/services/cloud-devops',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/services/cloud-devops'),
  },
};

const serviceSchema = serviceHubSchema({
  slug: 'cloud-devops',
  name: 'Cloud & DevOps Services',
  serviceType: 'Cloud & DevOps',
  description: DESCRIPTION,
});

const breadcrumbSchema = serviceBreadcrumbSchema({ slug: 'cloud-devops', label: 'Cloud & DevOps' });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
      <PageClient />
    </>
  );
}
