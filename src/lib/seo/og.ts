import { BUSINESS } from './business';

export const OG_SITE_DEFAULTS = { siteName: 'Mapletech Labs', locale: 'en_CA' } as const;

/** Default Open Graph image set for pages without a dedicated OG image. */
export const DEFAULT_OG_IMAGES = [
  {
    url: BUSINESS.image,
    width: 1200,
    height: 630,
    alt: `${BUSINESS.name} — software development, AI and web services in Canada`,
  },
];

export const OG_SITE_DEFAULTS = { siteName: BUSINESS.name, locale: 'en_CA' } as const;
