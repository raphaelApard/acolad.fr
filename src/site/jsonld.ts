import { business } from '../content/business';
import {
  ancestorServices,
  defaultLang,
  href,
  langs,
  serviceIds,
  shareImagePath,
  type GuideId,
  type PageId,
  type SectorId,
  type ServiceId,
} from './routes';
import type { Question, SiteContent } from './types';

// Structured data. The @ids are shared by every locale and page so search engines see one
// site, one company and one founder.

const abs = (path: string, site: URL) => new URL(path, site).href;

const ids = (site: URL) => ({
  website: abs('/#website', site),
  business: abs('/#business', site),
  founder: abs('/#founder', site),
});

/** Plain text of a rich string: link labels only, no markers, no all-caps [PLACEHOLDER]. */
const plain = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s*\[[^\]\p{Ll}]*\]/gu, '')
    .replace(/\*\*|`/g, '');

/** Where a page sits in the site, from the home page down to the page itself. */
function breadcrumb(content: SiteContent, trail: { name: string; page: PageId }[], site: URL): object {
  const pageUrl = abs(href(trail[trail.length - 1]!.page, content.lang), site);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [{ name: content.siteName, page: 'home' as PageId }, ...trail].map(({ name, page }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: abs(href(page, content.lang), site),
    })),
  };
}

/** Questions and answers of a page. Answers that are still placeholders are left out. */
function faqPage(content: SiteContent, url: string, faq: Question[]): object {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: content.lang,
    mainEntity: faq
      .filter(({ answer }) => !/^\[[^\]]*\]$/.test(answer))
      .map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: plain(answer) },
      })),
  };
}

/** Pages described as a page of the site, with their schema.org type. */
const pageTypes = {
  sectors: 'CollectionPage',
  guides: 'CollectionPage',
  security: 'WebPage',
  work: 'CollectionPage',
  caseStudy: 'WebPage',
  about: 'AboutPage',
  contact: 'ContactPage',
  legal: 'WebPage',
} as const;

export type DescribedPage = keyof typeof pageTypes;

/** Work, case study, about, contact and legal pages: the page, about the company, and its trail. */
export function pageGraph(content: SiteContent, page: DescribedPage, site: URL): object {
  const id = ids(site);
  const url = abs(href(page, content.lang), site);
  const work = { name: content.nav.work, page: 'work' as PageId };
  const trails: Record<DescribedPage, { name: string; page: PageId }[]> = {
    sectors: [{ name: content.nav.sectors, page: 'sectors' }],
    guides: [{ name: content.nav.guides, page: 'guides' }],
    security: [{ name: content.nav.security, page: 'security' }],
    work: [work],
    caseStudy: [work, { name: content.projects.ovhcloud.name, page: 'caseStudy' }],
    about: [{ name: content.nav.about, page: 'about' }],
    contact: [{ name: content.nav.contact, page: 'contact' }],
    legal: [{ name: content.legal.h1, page: 'legal' }],
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageTypes[page],
        '@id': `${url}#webpage`,
        url,
        name: content[page].meta.title,
        description: content[page].meta.description,
        inLanguage: content.lang,
        isPartOf: { '@id': id.website },
        about: { '@id': id.business },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      breadcrumb(content, trails[page], site),
    ],
  };
}

/** Home page: the site, the company and its founder. */
export function homeGraph(content: SiteContent, site: URL): object {
  const id = ids(site);
  const url = abs(href('home', content.lang), site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': id.website,
        url: abs(href('home', defaultLang), site),
        name: content.siteName,
        inLanguage: langs,
        publisher: { '@id': id.business },
      },
      {
        '@type': 'ProfessionalService',
        '@id': id.business,
        name: business.name,
        legalName: business.legalName,
        description: content.home.meta.description,
        url,
        logo: abs('/logo.png', site),
        image: abs(shareImagePath(content.lang), site),
        email: business.email,
        telephone: business.telephone,
        foundingDate: business.foundingDate,
        vatID: business.vatID,
        address: { '@type': 'PostalAddress', ...business.address },
        areaServed: [
          { '@type': 'City', name: business.workLocality },
          { '@type': 'Country', name: 'France' },
        ],
        founder: { '@id': id.founder },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: content.home.services.eyebrow,
          itemListElement: serviceIds.map((serviceId) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: content.services[serviceId].name,
              url: abs(href(serviceId, content.lang), site),
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': id.founder,
        name: content.about.founder.name,
        worksFor: { '@id': id.business },
        address: { '@type': 'PostalAddress', ...business.home },
      },
    ],
  };
}

/** Service page: the service, offered by the company, its questions and answers, and its trail. */
export function serviceGraph(content: SiteContent, serviceId: ServiceId, site: URL): object {
  const service = content.services[serviceId];
  const ancestors = ancestorServices(serviceId).reverse();
  const url = abs(href(serviceId, content.lang), site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: service.name,
        description: service.meta.description,
        url,
        inLanguage: content.lang,
        provider: { '@id': ids(site).business },
        areaServed: { '@type': 'Country', name: 'France' },
      },
      faqPage(content, url, service.faq),
      breadcrumb(
        content,
        [
          ...ancestors.map((id) => ({ name: content.services[id].name, page: id })),
          { name: service.name, page: serviceId },
        ],
        site,
      ),
    ],
  };
}

/** Trade page: a page about the company's work for that trade, its questions, and its trail. */
export function sectorGraph(content: SiteContent, sectorId: SectorId, site: URL): object {
  const sector = content.sectors.items[sectorId];
  const url = abs(href(sectorId, content.lang), site);
  const id = ids(site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: sector.meta.title,
        description: sector.meta.description,
        inLanguage: content.lang,
        isPartOf: { '@id': id.website },
        about: { '@id': id.business },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      faqPage(content, url, sector.faq),
      breadcrumb(
        content,
        [
          { name: content.nav.sectors, page: 'sectors' },
          { name: sector.name, page: sectorId },
        ],
        site,
      ),
    ],
  };
}

/** Guide: an article by the founder, published by the company, and its trail. */
export function guideGraph(content: SiteContent, guideId: GuideId, site: URL): object {
  const guide = content.guides.items[guideId];
  const url = abs(href(guideId, content.lang), site);
  const id = ids(site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: guide.h1,
        description: guide.meta.description,
        inLanguage: content.lang,
        dateModified: guide.updatedAt,
        image: abs(shareImagePath(content.lang), site),
        author: { '@id': id.founder },
        publisher: { '@id': id.business },
        isPartOf: { '@id': id.website },
      },
      breadcrumb(
        content,
        [
          { name: content.nav.guides, page: 'guides' },
          { name: guide.name, page: guideId },
        ],
        site,
      ),
    ],
  };
}
