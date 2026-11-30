import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getServiceBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { seoDescription } from '@/lib/seo/description';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const DESCRIPTION = 'Terraform and Pulumi IaC by Edmonton-based Mapletech Labs: GitOps workflows, state management and security scanning. 70+ IaC projects delivered in Canada.';

export const metadata: Metadata = {
  title: seoTitle('Infrastructure as Code Services | Terraform'),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle('Infrastructure as Code Services | Terraform'),
    description: DESCRIPTION,
    url: 'https://mapletechlabs.ca/services/cloud-devops/infrastructure-as-code',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/services/cloud-devops/infrastructure-as-code'),
  },
};

export default function Page() {
  const breadcrumbs = getServiceBreadcrumbs('cloud-devops', 'infrastructure-as-code');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name={'Infrastructure as Code Services'}
        description={DESCRIPTION}
        url={'https://mapletechlabs.ca/services/cloud-devops/infrastructure-as-code'}
      />
      <PageClient />
    </>
  );
}
