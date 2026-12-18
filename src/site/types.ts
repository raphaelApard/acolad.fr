import type { Precision, VersionStatus } from './drupal-versions';
import type { GuideId, Lang, PageId, SectorId, ServiceId } from './routes';

// Copy of the site, one object per locale (fr.ts, en.ts) with the same structure.
//
// "Rich" strings may hold links written `[label](page:<PageId>)`, `[label](https://…)` or
// `[label](mailto:…)`, and `**strong**` / `` `code` `` spans; see rich.ts. Text in [SQUARE
// BRACKETS CAPITALS] is a placeholder still to be filled in before going live.

export type ProjectId = 'ovhcloud' | 'docteurConso' | 'cnrs' | 'obepine' | 'issy' | 'syndex' | 'hospital' | 'meetToTravel' | 'parisSaclay';

export type ClientId =
  | 'ovhcloud'
  | 'cnrs'
  | 'hospital'
  | 'pantheonSorbonne'
  | 'eyFabernovel'
  | 'parisSaclay'
  | 'syndex'
  | 'muzeo'
  | 'docteurConso'
  | 'axess'
  | 'issy'
  | 'humansConnexion'
  | 'makinaCorpus';

/** A client of the logo band: its logo (see images.ts) and its name, read out as the logo's text. */
export interface Client {
  id: ClientId;
  name: string;
}

export interface Meta {
  /** <title>, without the site name (see `pageTitle`). */
  title: string;
  description: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface Fact {
  label: string;
  /** One line per entry. */
  lines: string[];
}

/** A project shown as a card: screenshot, optional meta line, name, text. */
export interface ProjectCard {
  project: ProjectId;
  meta?: string;
  text: string;
}

export interface Plan {
  title: string;
  text: string;
  /** Price, or a placeholder; `prefix` comes before it and `unit` after it, in small type. */
  prefix?: string;
  price: string;
  unit?: string;
  points: string[];
}

export type Showcase = { eyebrow: string; title: string } & (
  | { kind: 'projects'; items: ProjectCard[] }
  | { kind: 'cards'; numbered: boolean; items: TitledText[] }
  | { kind: 'plans'; items: Plan[] }
);

/** Copy of the timeline of the Drupal versions; the dates are in drupal-versions.ts. */
export interface VersionTimeline {
  eyebrow: string;
  title: string;
  text: string;
  /** Status line of a version, a rich string; `{date}` is its end of support, or its release when upcoming. */
  status: Record<VersionStatus, string>;
  /** A date at each precision; `{date}` is the day, month and year, or the month and year for `earlyMonth`. */
  dates: Record<Precision, string>;
  /** Rich string under the timeline; `{date}` is the day the dates were checked. */
  source: string;
}

export interface Service {
  /** "01" to "03", pillars only (see `pillarIds`); a service that is part of a pillar has none. */
  number?: string;
  /** Full name: footer, 404 page. */
  name: string;
  /** Short name in the header menu. */
  navLabel: string;
  /** One line under the service's title in the header's services panel. */
  navText: string;
  /** Card in the services grid of the home page. */
  card: { title: string; text: string; points: string[]; link: string };
  /** Option of the "your need" select on the contact page. */
  contactOption: string;
  meta: Meta;
  eyebrow: string;
  h1: string;
  lead: string;
  cta: string;
  coverTitle: string;
  cover: TitledText[];
  /** Service with services of its own: heading of their cards, after what the service covers. */
  subServicesTitle?: string;
  /** Drupal page only, between the hero and what the service covers. */
  versions?: VersionTimeline;
  process: { title: string; steps: TitledText[] };
  /** References or deliverables; a page without one goes from its process to its FAQ. */
  showcase?: Showcase;
  faq: Question[];
}

/** A question and its answer, a rich string. */
export interface Question {
  question: string;
  answer: string;
}

/** A use case of a trade, leading to the service that delivers it. */
export interface UseCase {
  title: string;
  text: string;
  service: ServiceId;
}

/** A trade page: what automation and bespoke tools change for one kind of business. */
export interface Sector {
  /** Name in lists: trades page, footer, service pages. */
  name: string;
  /** One line under its name in lists. */
  summary: string;
  link: string;
  meta: Meta;
  h1: string;
  lead: string;
  cta: string;
  pains: { title: string; items: TitledText[] };
  /** The services each use case leads to must be in `sectorServices` (routes.ts). */
  useCases: { title: string; items: UseCase[] };
  /** Projects already delivered for this trade, when there are some. */
  references?: { title: string; items: ProjectCard[] };
  /** `text` is a rich string. */
  trust: { title: string; text: string };
  faq: Question[];
}

/** An article that answers a question asked before buying. */
export interface Guide {
  /** Name in lists: guides page, footer, service pages. */
  name: string;
  /** One line under its name in lists. */
  summary: string;
  meta: Meta;
  h1: string;
  lead: string;
  /** ISO date of the last review, shown on the page and given to search engines. */
  updatedAt: string;
  readingTime: string;
  /** What to remember, beside the article. */
  keyPoints: string[];
  /** Paragraphs are rich strings. */
  sections: { title: string; paragraphs: string[] }[];
}

export interface WorkItem {
  project: ProjectId;
  meta: string;
  /** Defaults to the project name. */
  title?: string;
  text: string;
  points?: string[];
  tags: string[];
  /** Links to the case study. */
  caseStudy?: boolean;
}

export interface SiteContent {
  lang: Lang;
  languageName: string;
  siteName: string;
  ui: {
    skipLink: string;
    mainNav: string;
    languageSwitch: string;
    openMenu: string;
    closeMenu: string;
    homeLink: string;
    technologies: string;
    faqTitle: string;
    processEyebrow: string;
    servicePrefix: string;
  };
  /** Menu labels of the pages that are not services. */
  /** `services` labels the button that opens the list of services. */
  /** `sectors`, `guides` and `security` also name those pages in breadcrumbs and in the footer. */
  nav: Record<'services' | 'sectors' | 'sectorsAll' | 'guides' | 'security' | 'work' | 'about' | 'contact', string>;
  projects: Record<ProjectId, { name: string; alt: string }>;
  cta: { title: string; text: string; button: string };
  footer: {
    tagline: string;
    servicesTitle: string;
    companyTitle: string;
    contactTitle: string;
    resourcesTitle: string;
    location: string;
    /** Copyright holder; the footer prefixes "© <founding year>–<build year>". */
    copyright: string;
    note: string;
  };
  home: {
    meta: Meta;
    eyebrow: string;
    h1: string;
    /** Opening words of `h1`, shown in a muted tone. `h1` must start with them. */
    h1Muted: string;
    /** Played in turn by the hero animation: each pair is a statement, then what completes it. */
    punchlines: {
      pairs: [string, string][];
    };
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    clientsLabel: string;
    /** Accessible names of the arrows that page through the client logos. */
    clientsPrevious: string;
    clientsNext: string;
    clients: Client[];
    services: { eyebrow: string; title: string; text: string };
    method: { eyebrow: string; title: string; steps: TitledText[] };
    work: { eyebrow: string; title: string; link: string; items: ProjectCard[] };
    company: { eyebrow: string; title: string; text: string; link: string; facts: Fact[] };
  };
  services: Record<ServiceId, Service>;
  sectors: {
    meta: Meta;
    eyebrow: string;
    h1: string;
    lead: string;
    listTitle: string;
    /** `text` is a rich string, for the trades without a page. */
    other: { title: string; text: string; cta: string };
    /** Heading of the services a trade page leads to. */
    servicesTitle: string;
    /** Heading of the trades on a service page. */
    relatedTitle: string;
    items: Record<SectorId, Sector>;
  };
  guides: {
    meta: Meta;
    eyebrow: string;
    h1: string;
    lead: string;
    listTitle: string;
    readLink: string;
    /** `{date}` is the day of the last review. */
    updated: string;
    keyPointsTitle: string;
    /** Headings of the services a guide leads to, and of the other guides. */
    servicesTitle: string;
    othersTitle: string;
    /** Heading of the guides on a service page. */
    relatedTitle: string;
    items: Record<GuideId, Guide>;
  };
  security: {
    meta: Meta;
    eyebrow: string;
    h1: string;
    lead: string;
    /** Item texts are rich strings. */
    sections: { title: string; items: TitledText[] }[];
    servicesTitle: string;
    faq: Question[];
  };
  work: {
    meta: Meta;
    eyebrow: string;
    h1: string;
    lead: string;
    caseStudyLink: string;
    items: WorkItem[];
    othersTitle: string;
    others: ProjectCard[];
  };
  caseStudy: {
    meta: Meta;
    back: string;
    eyebrow: string;
    h1: string;
    facts: Fact[];
    stackTitle: string;
    stack: string[];
    achievementsTitle: string;
    achievements: string[];
    intro: string;
    sections: { title: string; paragraphs: string[] }[];
    next: { label: string; project: ProjectId; link: string };
  };
  about: {
    meta: Meta;
    eyebrow: string;
    h1: string;
    lead: string;
    timeline: { eyebrow: string; title: string; items: { year: string; text: string; highlight?: boolean }[] };
    /** `portraitAlt` describes the founder's photo. */
    founder: { eyebrow: string; name: string; text: string; portraitAlt: string };
    commitments: { title: string; items: TitledText[] };
    technologies: { title: string; groups: { label: string; items: string[] }[] };
  };
  contact: {
    meta: Meta;
    eyebrow: string;
    h1: string;
    lead: string;
    details: { email: string; phone: string; address: string; addressLines: string[] };
    next: { title: string; steps: string[] };
    form: {
      name: string;
      company: string;
      email: string;
      need: string;
      otherNeed: string;
      message: string;
      messageHint: string;
      /** Rich string. */
      privacy: string;
      submit: string;
      /** Shown once the message is sent. */
      sent: string;
      /** Rich string, shown when sending failed. */
      failed: string;
    };
  };
  legal: {
    meta: Meta;
    h1: string;
    updated: string;
    /** ISO date, for the sitemap. */
    updatedAt: string;
    tocLabel: string;
    /** Paragraphs are rich strings. The Matomo opt-out follows the last section. */
    sections: { id: string; title: string; paragraphs: string[] }[];
    optOut: { label: string; on: string; off: string; unavailable: string };
  };
  notFound: {
    meta: Meta;
    eyebrow: string;
    h1: string;
    text: string;
    cta: string;
    navLabel: string;
  };
}

export type { GuideId, Lang, PageId, SectorId, ServiceId };
