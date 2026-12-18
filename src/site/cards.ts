import { href, type GuideId, type SectorId, type ServiceId } from './routes';
import type { SiteContent } from './types';

// Link cards (see LinkCards.astro) of the pages that lead to one another: services, trades
// and guides.

export const serviceCard = (site: SiteContent, id: ServiceId) => ({
  title: site.services[id].card.title,
  text: site.services[id].card.text,
  href: href(id, site.lang),
  link: site.services[id].card.link,
});

export const sectorCard = (site: SiteContent, id: SectorId) => ({
  title: site.sectors.items[id].name,
  text: site.sectors.items[id].summary,
  href: href(id, site.lang),
  link: site.sectors.items[id].link,
});

export const guideCard = (site: SiteContent, id: GuideId) => ({
  title: site.guides.items[id].name,
  text: site.guides.items[id].summary,
  href: href(id, site.lang),
  link: site.guides.readLink,
});
