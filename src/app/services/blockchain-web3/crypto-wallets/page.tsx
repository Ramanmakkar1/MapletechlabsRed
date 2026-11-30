import type { Metadata } from 'next';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceSchema } from '@/components/ServiceSchema';
import { getServiceBreadcrumbs } from '@/data/breadcrumbs';
import PageClient from './PageClient';
import { canonicalUrl } from '@/lib/seo/canonical';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const TITLE = 'Crypto Wallet Development Company in Canada';
const DESCRIPTION = 'Crypto wallet development in Canada: secure multi-chain wallets with HD key management and hardware wallet integration from Mapletech Labs in Edmonton.';

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: seoDescription(DESCRIPTION),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    images: DEFAULT_OG_IMAGES,
    title: ogTitle(TITLE),
    description: seoDescription(DESCRIPTION),
    url: 'https://mapletechlabs.ca/services/blockchain-web3/crypto-wallets',
    type: 'website',
  },
  alternates: {
    canonical: canonicalUrl('/services/blockchain-web3/crypto-wallets'),
  },
};

export default function Page() {
  const breadcrumbs = getServiceBreadcrumbs('blockchain-web3', 'crypto-wallets');

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <ServiceSchema
        name={'Crypto Wallet Development'}
        description={DESCRIPTION}
        url={'https://mapletechlabs.ca/services/blockchain-web3/crypto-wallets'}
      />
      <PageClient />
    </>
  );
}
