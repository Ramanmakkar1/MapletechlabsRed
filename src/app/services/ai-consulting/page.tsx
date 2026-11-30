import type { Metadata } from 'next';
import PageClient, { FAQS } from './PageClient';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { FaqSchema, ServiceSchema } from '@/components/ServiceSchema';
import { canonicalUrl } from '@/lib/seo/canonical';
import { seoTitle, ogTitle } from '@/lib/seo/title';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'AI Consulting Services in Canada | Edmonton AI Consultants';
const DESCRIPTION = 'AI consulting for Canadian businesses: assess use cases and data readiness, compare build versus buy, and plan feasibility, integrations and next steps.';
const URL = canonicalUrl('/services/ai-consulting');

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: DESCRIPTION,
    url: URL,
    type: 'website',
  },
  alternates: {
    canonical: URL,
  },
};

export default function Page() {
  return (
    <>
      <ServiceSchema
        name="AI Consulting Services"
        description={DESCRIPTION}
        url={URL}
        serviceType="AI Consulting"
      />
      <BreadcrumbSchema
        items={[
          { position: 1, name: 'Home', item: canonicalUrl('/') },
          { position: 2, name: 'Services', item: canonicalUrl('/services') },
          { position: 3, name: 'AI Consulting', item: URL },
        ]}
      />
      <FaqSchema faqs={FAQS} />
      <PageClient />
    </>
  );
}
