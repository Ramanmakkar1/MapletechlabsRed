import { Metadata } from 'next';
import FAQPageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { FAQ_ITEMS } from '@/data/faq-categories';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { faqPageSchema } from '@/lib/seo/schema';
import { safeJsonLd } from '@/lib/seo/jsonLd';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'FAQ: Custom Software Projects in Canada';
const DESCRIPTION = 'Get answers to common questions about working with Mapletech Labs: pricing, timelines, tech stack, IP ownership, post-launch support and NDAs.';

export const dynamic = 'force-static';
// Keep the prerendered FAQ HTML cached until the next deploy so the audit does
// not measure a cold server render as the response time.
export const revalidate = false;

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/faq',
    type: 'website',
    images: DEFAULT_OG_IMAGES,
  },
  alternates: {
    canonical: canonicalUrl('/faq'),
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqPageSchema(FAQ_ITEMS.map(faq => ({ question: faq.q, answer: faq.a })))) }}
      />
      <BreadcrumbSchema items={[{ position: 1, name: 'Home', item: 'https://mapletechlabs.ca' }, { position: 2, name: 'FAQ', item: 'https://mapletechlabs.ca/faq' }]} />
      <FAQPageClient />
    </>
  );
}
