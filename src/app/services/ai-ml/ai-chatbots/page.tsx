import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getServiceBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { seoTitle, ogTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

export const dynamic = 'force-static';
export const revalidate = false;

const TITLE = 'AI Chatbot Development Company in Canada';
const DESCRIPTION = 'AI chatbot development company in Canada: Mapletech Labs builds AI agents for customer support, sales and internal operations. Free consultation.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/services/ai-ml/ai-chatbots',
    type: 'website',
    ...OG_SITE_DEFAULTS,
  },
  alternates: {
    canonical: canonicalUrl('/services/ai-ml/ai-chatbots'),
  },
};

export default function Page() {
  const breadcrumbs = getServiceBreadcrumbs('ai-ml', 'ai-chatbots');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name={'AI Chatbot Development'}
        description={DESCRIPTION}
        url={'https://mapletechlabs.ca/services/ai-ml/ai-chatbots'}
      />
      <PageClient />
    </>
  );
}
