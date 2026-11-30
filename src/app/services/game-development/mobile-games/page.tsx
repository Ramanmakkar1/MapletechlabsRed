import type { Metadata } from 'next';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getServiceBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'Mobile Game Development Company in Canada';
// OWNER DECISION: this page says '50+ games shipped, 10M+ downloads'; services/game-development/hyper-casual-games says '40+ games shipped and 50M+ downloads'. Raman to confirm which totals apply to each page; keep both until then.
const DESCRIPTION = 'Mobile game development company in Canada: iOS and Android games from hyper-casual to mid-core with proven monetization. 50+ games shipped, 10M+ downloads.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/services/game-development/mobile-games',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/services/game-development/mobile-games'),
  },
};

export default function Page() {
  const breadcrumbs = getServiceBreadcrumbs('game-development', 'mobile-games');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name={'Mobile Game Development'}
        description={DESCRIPTION}
        url={'https://mapletechlabs.ca/services/game-development/mobile-games'}
      />
      <PageClient />
    </>
  );
}
