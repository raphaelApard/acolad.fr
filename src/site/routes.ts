// Every page of the site and its address in each locale. French lives at the root, English
// under /en/ (see `i18n` in astro.config.mjs). Paths have no leading or trailing slash here.
export type Lang = 'fr' | 'en';

export const langs: Lang[] = ['fr', 'en'];

// Must match `i18n.defaultLocale` in astro.config.mjs.
export const defaultLang: Lang = 'fr';

// Every service page, in the order they are listed (footer, contact form, structured data).
export const serviceIds = [
  'ai',
  'apps',
  'hosting',
  'translation',
  'mcpAdmin',
  'docAssistant',
  'portals',
  'dataPlatforms',
  'aiChanges',
  'goLive',
  'tma',
  'migration',
  'drupal',
  'wordpress',
  'replacement',
] as const;
export type ServiceId = (typeof serviceIds)[number];

// The three offers the site leads with: numbered, on the home page and in the header menu.
// The other services are parts of one of them, directly or through another service, see
// `parentService`.
export const pillarIds = ['ai', 'apps', 'hosting'] as const satisfies readonly ServiceId[];
export type PillarId = (typeof pillarIds)[number];

export const parentService: Partial<Record<ServiceId, ServiceId>> = {
  translation: 'ai',
  mcpAdmin: 'ai',
  docAssistant: 'ai',
  portals: 'apps',
  dataPlatforms: 'apps',
  aiChanges: 'apps',
  goLive: 'hosting',
  tma: 'hosting',
  migration: 'hosting',
  drupal: 'migration',
  wordpress: 'migration',
  replacement: 'migration',
};

/** The services a service is part of, from its direct parent up to its pillar. */
export function ancestorServices(id: ServiceId): ServiceId[] {
  const parent = parentService[id];
  return parent ? [parent, ...ancestorServices(parent)] : [];
}

/** The services that are directly part of a service, in the order of `serviceIds`. */
export function subServices(id: ServiceId): ServiceId[] {
  return serviceIds.filter((sub) => parentService[sub] === id);
}

// Trades with a page of their own: what automation and bespoke tools change for them.
export const sectorIds = [
  'accounting',
  'lawyers',
  'consulting',
  'training',
  'realEstate',
  'construction',
  'cutting',
  'publicSector',
] as const;
export type SectorId = (typeof sectorIds)[number];

/**
 * The services a trade page leads to, in the order it lists them. Service pages list the trades
 * back from this table, so both directions of the links stay in step.
 */
export const sectorServices: Record<SectorId, ServiceId[]> = {
  accounting: ['ai', 'docAssistant', 'mcpAdmin', 'portals', 'replacement'],
  lawyers: ['ai', 'docAssistant', 'portals', 'hosting', 'mcpAdmin'],
  consulting: ['translation', 'docAssistant', 'portals', 'dataPlatforms', 'apps'],
  training: ['portals', 'apps', 'dataPlatforms', 'ai', 'docAssistant', 'replacement'],
  realEstate: ['ai', 'translation', 'mcpAdmin', 'portals', 'docAssistant'],
  construction: ['ai', 'apps', 'portals', 'aiChanges', 'replacement'],
  cutting: ['apps', 'ai', 'aiChanges', 'replacement', 'translation'],
  publicSector: ['drupal', 'tma', 'translation', 'mcpAdmin', 'portals', 'hosting'],
};

// Articles that answer a question asked before buying, each leading to the services it is about.
export const guideIds = ['guideMcp', 'guideAiCost', 'guideWordpress'] as const;
export type GuideId = (typeof guideIds)[number];

export const guideServices: Record<GuideId, ServiceId[]> = {
  guideMcp: ['ai', 'mcpAdmin', 'aiChanges'],
  guideAiCost: ['ai', 'translation', 'goLive'],
  guideWordpress: ['wordpress', 'migration', 'mcpAdmin'],
};

/** The services the security page vouches for, linked from it. */
export const securityServices: ServiceId[] = ['ai', 'mcpAdmin', 'aiChanges', 'goLive', 'hosting'];

/** The trades that lead to a service, in the order of `sectorIds`. */
export function sectorsOf(id: ServiceId): SectorId[] {
  return sectorIds.filter((sector) => sectorServices[sector].includes(id));
}

/** The guides about a service, in the order of `guideIds`. */
export function guidesOf(id: ServiceId): GuideId[] {
  return guideIds.filter((guide) => guideServices[guide].includes(id));
}

export type PageId =
  | 'home'
  | ServiceId
  | 'sectors'
  | SectorId
  | 'guides'
  | GuideId
  | 'security'
  | 'work'
  | 'caseStudy'
  | 'about'
  | 'contact'
  | 'legal';

const paths: Record<PageId, Record<Lang, string>> = {
  home: { fr: '', en: '' },
  apps: { fr: 'applications-metier', en: 'business-applications' },
  tma: { fr: 'tma', en: 'application-maintenance' },
  migration: { fr: 'migration', en: 'migration' },
  drupal: { fr: 'migration/drupal', en: 'migration/drupal' },
  wordpress: { fr: 'migration/wordpress', en: 'migration/wordpress' },
  replacement: { fr: 'migration/remplacement-outils', en: 'migration/tool-replacement' },
  hosting: { fr: 'hebergement', en: 'hosting' },
  ai: { fr: 'integration-ia', en: 'ai-integration' },
  translation: { fr: 'integration-ia/traduction-site', en: 'ai-integration/website-translation' },
  mcpAdmin: { fr: 'integration-ia/administration-mcp', en: 'ai-integration/mcp-administration' },
  docAssistant: { fr: 'integration-ia/assistant-documents', en: 'ai-integration/document-assistant' },
  portals: { fr: 'applications-metier/portails-extranets', en: 'business-applications/portals-extranets' },
  dataPlatforms: { fr: 'applications-metier/plateformes-donnees', en: 'business-applications/data-platforms' },
  aiChanges: { fr: 'applications-metier/evolutions-par-ia', en: 'business-applications/ai-driven-changes' },
  goLive: { fr: 'hebergement/mise-en-production-ia', en: 'hosting/ai-built-app-go-live' },
  sectors: { fr: 'metiers', en: 'industries' },
  accounting: { fr: 'metiers/expert-comptable', en: 'industries/accounting-firms' },
  lawyers: { fr: 'metiers/avocats-notaires', en: 'industries/law-firms-notaries' },
  consulting: { fr: 'metiers/cabinet-conseil', en: 'industries/consulting-firms' },
  training: { fr: 'metiers/organisme-formation', en: 'industries/training-providers' },
  realEstate: { fr: 'metiers/immobilier', en: 'industries/real-estate' },
  construction: { fr: 'metiers/artisans-btp', en: 'industries/construction-trades' },
  cutting: { fr: 'metiers/atelier-decoupe', en: 'industries/cutting-workshops' },
  publicSector: { fr: 'metiers/collectivites', en: 'industries/public-sector' },
  guides: { fr: 'guides', en: 'guides' },
  guideMcp: { fr: 'guides/serveur-mcp', en: 'guides/mcp-server' },
  guideAiCost: { fr: 'guides/cout-ia-pme', en: 'guides/ai-cost-small-business' },
  guideWordpress: { fr: 'guides/quitter-wordpress', en: 'guides/leaving-wordpress' },
  security: { fr: 'securite-donnees', en: 'security-and-data' },
  work: { fr: 'realisations', en: 'work' },
  // Same address as the case study of the former one-page site.
  caseStudy: { fr: 'missions/ovhcloud', en: 'missions/ovhcloud' },
  about: { fr: 'a-propos', en: 'about' },
  contact: { fr: 'contact', en: 'contact' },
  // Same addresses as the former legal pages.
  legal: { fr: 'mentions-legales', en: 'legal-notice' },
};

export const pageIds = Object.keys(paths) as PageId[];

export function isServiceId(id: PageId): id is ServiceId {
  return (serviceIds as readonly string[]).includes(id);
}

export function isSectorId(id: PageId): id is SectorId {
  return (sectorIds as readonly string[]).includes(id);
}

export function isGuideId(id: PageId): id is GuideId {
  return (guideIds as readonly string[]).includes(id);
}

/** The page path as Astro's rest parameter expects it; `undefined` for the French home page. */
export function routeParam(id: PageId, lang: Lang): string | undefined {
  const path = [lang === defaultLang ? '' : lang, paths[id][lang]].filter(Boolean).join('/');
  return path || undefined;
}

/** Root-relative URL of a page, with its trailing slash. */
export function href(id: PageId, lang: Lang): string {
  const param = routeParam(id, lang);
  return param ? `/${param}/` : '/';
}

/**
 * Preview image of every page of a locale when it is shared (Open Graph, structured data).
 * The files are in public/, drawn by scripts/og-image.ts; their address never changes, so
 * previews already cached by social networks stay valid.
 */
export const shareImage = { width: 1200, height: 630 };

export function shareImagePath(lang: Lang): string {
  return `/og-${lang}.png`;
}

/** The same page in every locale, for hreflang links, the sitemap and the language switch. */
export function alternates(id: PageId): Record<Lang, string> {
  return Object.fromEntries(langs.map((lang) => [lang, href(id, lang)])) as Record<Lang, string>;
}
