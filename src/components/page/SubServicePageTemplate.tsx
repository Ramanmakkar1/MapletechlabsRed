import type { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MediaBand from '@/components/MediaBand';
import ServiceProof from '@/components/ServiceProof';
import Credentials from '@/components/home/Credentials';
import FaqSplit from '@/components/home/FaqSplit';
import { defaultFaqs } from '@/data/faqs';
import { FaqSchema } from '@/components/ServiceSchema';
import PageHero from './PageHero';
import FinalCta from '@/components/home/FinalCta';
import { StatRow, ServicesGrid, ProcessSteps, WhyUs, SuccessStories } from './Blocks';
import { serviceMedia, defaultMedia, officeMedia } from '@/data/media';
import { services as servicesAllowlist } from '@/data/services';
import { cities as citiesAllowlist } from '@/data/cities';
import { contactHrefFor } from '@/lib/enquiryContext';
import type { Faq, HeroCopy, ServiceCard, Stat, Step } from './types';

const heroShots = [officeMedia.desk, officeMedia.meeting, officeMedia.open];

/* Sub-service page: the same sequence, trimmed to what the page has data for.
   `caseStudySlugs` and `buyerContent` are optional slots used only by pages
   that pass their own content; without them the page renders the base sequence. */
export default function SubServicePageTemplate({ parent, name, copy, stats, services, steps, faqs, capabilitiesTitle, buyerContent, caseStudySlugs }: {
  parent: { href: string; label: string }; name: string; copy: HeroCopy; stats: Stat[]; services: ServiceCard[]; steps: Step[]; faqs: Faq[]; capabilitiesTitle?: string; buyerContent?: ReactNode; caseStudySlugs?: string[];
}) {
  const parentSlug = parent.href.split('/').pop() ?? '';
  const contactHref = contactHrefFor(parentSlug, undefined, servicesAllowlist, citiesAllowlist);
  const hero = heroShots[name.length % heroShots.length];
  // One list drives both the visible FAQ section and its FAQPage JSON-LD.
  const renderedFaqs = faqs ?? defaultFaqs;
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: parent.label, href: parent.href }, { label: name }]} copy={copy} stats={stats} photo={hero} serviceName={name} contactHref={contactHref} />
        <StatRow stats={stats} />
        <ServicesGrid title={capabilitiesTitle ?? `Our ${name} capabilities`} items={services} />
        {caseStudySlugs?.length ? <ServiceProof slug={parentSlug} name={name} contactHref={contactHref} caseStudySlugs={caseStudySlugs} /> : null}
        {buyerContent}
        <MediaBand media={serviceMedia[parentSlug] ?? defaultMedia} />
        <ProcessSteps title="How we work" steps={steps} />
        <SuccessStories />
        <WhyUs />
        <Credentials />
        <FaqSplit faqs={renderedFaqs} title="Common questions" />
        {renderedFaqs.length ? <FaqSchema faqs={renderedFaqs} /> : null}
        <FinalCta contactHref={contactHref} />
      </main>
      <Footer />
    </>
  );
}
