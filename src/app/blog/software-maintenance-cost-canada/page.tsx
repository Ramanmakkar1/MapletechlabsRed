import type { Metadata } from 'next';
import ArticleTemplate from '@/components/blog/ArticleTemplate';
import { getArticle, getRelatedArticles } from '@/data/articles';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { FaqSchema } from '@/components/ServiceSchema';
import { getBlogBreadcrumbs } from '@/data/breadcrumbs';
import { canonicalUrl } from '@/lib/seo/canonical';
import { ogTitle, seoTitle } from '@/lib/seo/title';
import { seoDescription } from '@/lib/seo/description';
import { DEFAULT_OG_IMAGES, OG_SITE_DEFAULTS } from '@/lib/seo/og';

const source = getArticle('software-maintenance-cost-canada')!;
const a = {
  ...source,
  intro: [
    ...source.intro,
    'Need a team for this work? Our <a href="/services/software-maintenance">software maintenance and support service</a> explains what an engagement includes and how it is scoped.',
  ],
};
const URL = `https://mapletechlabs.ca/blog/software-maintenance-cost-canada`;

export const metadata: Metadata = {
  title: seoTitle(a.metaTitle),
  description: seoDescription(a.metaDescription),
  openGraph: {
    ...OG_SITE_DEFAULTS,
    title: ogTitle(a.metaTitle),
    description: seoDescription(a.metaDescription),
    images: DEFAULT_OG_IMAGES,
    type: 'article',
    publishedTime: a.date,
    modifiedTime: a.dateModified,
    url: URL,
  },
  alternates: { canonical: canonicalUrl('/blog/software-maintenance-cost-canada') },
};

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={getBlogBreadcrumbs(a.title, 'software-maintenance-cost-canada')} />
      <FaqSchema faqs={a.faqs} />
      <ArticleTemplate a={a} related={getRelatedArticles(a.slug)} />
    </>
  );
}
