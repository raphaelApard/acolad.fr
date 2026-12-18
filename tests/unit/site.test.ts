import { readFileSync } from 'node:fs';
import { business } from '../../src/content/business';
import { describe, expect, it } from 'vitest';
import {
  ancestorServices,
  alternates,
  getSite,
  href,
  langs,
  maxDescriptionLength,
  maxTitleLength,
  guideIds,
  guideServices,
  guidesOf,
  pageIds,
  pageMeta,
  pageTitle,
  parentService,
  pillarIds,
  routeParam,
  sectorIds,
  sectorServices,
  sectorsOf,
  serviceIds,
  subServices,
  type ServiceId,
} from '../../src/site';
import { axisPosition, drupalTimeline, formatDate, statusLine, versionStatus } from '../../src/site/drupal-versions';
import { pageGraph, serviceGraph } from '../../src/site/jsonld';
import { linkedPages, rich } from '../../src/site/rich';

const isPillar = (id: ServiceId) => (pillarIds as readonly ServiceId[]).includes(id);

const fr = getSite('fr');
const en = getSite('en');

// Replace every leaf value by its type so only the structure is compared.
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  }
  return typeof value;
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

describe('site content (src/site)', () => {
  it('shares the same structure in every locale', () => {
    expect(shape(en)).toEqual(shape(fr));
  });

  it('declares its own locale', () => {
    expect(fr.lang).toBe('fr');
    expect(en.lang).toBe('en');
  });

  it('mutes words the home h1 actually starts with', () => {
    for (const site of [fr, en]) {
      expect(site.home.h1.startsWith(site.home.h1Muted)).toBe(true);
    }
  });

  it('numbers the pillars in their order, and only them', () => {
    for (const site of [fr, en]) {
      expect(pillarIds.map((id) => site.services[id].number)).toEqual(['01', '02', '03']);
      for (const id of serviceIds.filter((id) => !isPillar(id))) {
        expect(site.services[id].number, id).toBeUndefined();
      }
    }
  });

  it('attaches every other service to a pillar, directly or through another service', () => {
    for (const id of serviceIds) {
      if (isPillar(id)) expect(parentService[id], id).toBeUndefined();
      else expect(pillarIds, id).toContain(ancestorServices(id).at(-1));
    }
    expect(subServices('ai')).toEqual(['translation', 'mcpAdmin', 'docAssistant']);
    expect(subServices('apps')).toEqual(['portals', 'dataPlatforms', 'aiChanges']);
    expect(subServices('hosting')).toEqual(['goLive', 'tma', 'migration']);
    expect(subServices('migration')).toEqual(['drupal', 'wordpress', 'replacement']);
    expect(ancestorServices('wordpress')).toEqual(['migration', 'hosting']);
  });

  it('gives every pillar as many services, so the menu columns line up', () => {
    const counts = pillarIds.map((id) => subServices(id).length);
    expect(new Set(counts).size, String(counts)).toBe(1);
  });

  it('titles the sub-services of every service that has some', () => {
    for (const site of [fr, en]) {
      for (const id of serviceIds) {
        if (subServices(id).length > 0) expect(site.services[id].subServicesTitle, id).toBeTruthy();
      }
    }
  });

  it.each([
    ['fr', fr],
    ['en', en],
  ])('only links to pages that exist (%s)', (_, site) => {
    for (const text of strings(site)) {
      for (const page of linkedPages(text)) expect(pageIds, text).toContain(page);
    }
  });

  it('keeps the same links and placeholders in every locale', () => {
    const marks = (site: unknown) =>
      strings(site).map((text) => [linkedPages(text), (text.match(/\[[^\]\p{Ll}]*\](?!\()/gu) ?? []).length]);
    // All-caps placeholders are counted, not compared: they are translated.
    expect(marks(en)).toEqual(marks(fr));
  });

  it.each([
    ['fr', fr],
    ['en', en],
  ])('keeps titles and descriptions short enough for a search result (%s)', (_, site) => {
    for (const id of pageIds) {
      const meta = pageMeta(site, id);
      expect(pageTitle(site, meta).length, meta.title).toBeLessThanOrEqual(maxTitleLength);
      expect(meta.description.length, meta.description).toBeLessThanOrEqual(maxDescriptionLength);
    }
  });

  it('leads every use case of a trade to one of its services, and uses them all', () => {
    for (const site of [fr, en]) {
      for (const id of sectorIds) {
        const used = new Set(site.sectors.items[id].useCases.items.map(({ service }) => service));
        expect([...used].sort(), id).toEqual([...sectorServices[id]].sort());
      }
    }
  });

  it('lists trades and guides back on the services they lead to', () => {
    for (const id of sectorIds) for (const service of sectorServices[id]) expect(sectorsOf(service)).toContain(id);
    for (const id of guideIds) for (const service of guideServices[id]) expect(guidesOf(service)).toContain(id);
    expect(sectorsOf('goLive')).toEqual([]);
  });

  it('dates every guide with a real day', () => {
    for (const site of [fr, en]) {
      for (const id of guideIds) expect(Number.isNaN(Date.parse(site.guides.items[id].updatedAt)), id).toBe(false);
    }
  });

  it('names the site in a title only when both fit', () => {
    expect(pageTitle(fr, { title: 'Contact', description: '' })).toBe('Contact | Acolad Développement');
    const long = 'x'.repeat(maxTitleLength - 5);
    expect(pageTitle(fr, { title: long, description: '' })).toBe(long);
  });

  // The company is one person: the copy speaks neither of a team nor in the first person plural.
  it('never says "we" for the company', () => {
    for (const text of strings(fr)) expect(text).not.toMatch(/\b(nous|notre|nos)\b/i);
    for (const text of strings(en)) expect(text).not.toMatch(/\b(we|our|us)\b/i);
  });
});

describe('routes', () => {
  it('serves French at the root and English under /en/', () => {
    expect(href('home', 'fr')).toBe('/');
    expect(href('home', 'en')).toBe('/en/');
    expect(routeParam('home', 'fr')).toBeUndefined();
    expect(href('tma', 'fr')).toBe('/tma/');
    expect(href('tma', 'en')).toBe('/en/application-maintenance/');
  });

  it('nests the new service pages under their pillar', () => {
    expect(href('translation', 'fr')).toBe('/integration-ia/traduction-site/');
    expect(href('goLive', 'en')).toBe('/en/hosting/ai-built-app-go-live/');
    expect(href('cutting', 'fr')).toBe('/metiers/atelier-decoupe/');
    expect(href('guideMcp', 'en')).toBe('/en/guides/mcp-server/');
  });

  it('keeps the addresses of the former legal pages and case study', () => {
    expect(alternates('legal')).toEqual({ fr: '/mentions-legales/', en: '/en/legal-notice/' });
    expect(alternates('caseStudy')).toEqual({ fr: '/missions/ovhcloud/', en: '/en/missions/ovhcloud/' });
  });

  it('gives every page its own address', () => {
    const all = langs.flatMap((lang) => pageIds.map((id) => href(id, lang)));
    expect(new Set(all).size).toBe(all.length);
  });
});

describe('rich text', () => {
  it('links pages in the locale of the text', () => {
    expect(rich('Voir la [TMA](page:tma).', 'fr')).toBe('Voir la <a href="/tma/">TMA</a>.');
    expect(rich('See [maintenance](page:tma).', 'en')).toBe('See <a href="/en/application-maintenance/">maintenance</a>.');
  });

  it('renders external links, strong and code spans', () => {
    expect(rich('**A** `b` [c](https://example.org) [d](mailto:a@b.fr)', 'fr')).toBe(
      '<strong>A</strong> <code>b</code> <a href="https://example.org">c</a> <a href="mailto:a@b.fr">d</a>',
    );
  });

  it('escapes markup and leaves placeholders alone', () => {
    expect(rich('<b>x</b> & [PRIX]', 'fr')).toBe('&lt;b&gt;x&lt;/b&gt; &amp; [PRIX]');
  });

  it('refuses a link to an unknown page', () => {
    expect(() => rich('[x](page:nowhere)', 'fr')).toThrow(/nowhere/);
  });
});

describe('Drupal versions timeline', () => {
  const [drupal7, , , drupal10, drupal11, drupal12] = drupalTimeline.versions;
  const on = (date: string) => new Date(`${date}T12:00:00Z`);

  it('works out each status from the day of the build', () => {
    expect(versionStatus(drupal7!, on('2026-11-18'))).toBe('ended');
    expect(versionStatus(drupal10!, on('2026-11-18'))).toBe('endingSoon');
    expect(versionStatus(drupal10!, on('2026-12-10'))).toBe('ended');
    expect(versionStatus(drupal11!, on('2026-11-18'))).toBe('supported');
    expect(versionStatus(drupal12!, on('2026-11-18'))).toBe('upcoming');
    expect(versionStatus(drupal12!, on('2026-12-08'))).toBe('current');
  });

  it('writes dates at their precision in each locale', () => {
    expect(formatDate('2023-11-01', 'fr', fr.services.drupal.versions!.dates)).toBe('le 1er novembre 2023');
    expect(formatDate('2023-11-01', 'en', en.services.drupal.versions!.dates)).toBe('1 November 2023');
    expect(formatDate(drupal11!.end!, 'fr', fr.services.drupal.versions!.dates)).toBe('début décembre 2028');
    expect(formatDate(drupal12!.released, 'en', en.services.drupal.versions!.dates)).toBe('the week of 7 December 2026');
  });

  it('contracts "à le" in French status lines', () => {
    expect(statusLine("**Supportée** jusqu'à {date}", 'le 9 décembre 2026', 'fr')).toBe("**Supportée** jusqu'au 9 décembre 2026");
    expect(statusLine("**Supportée** jusqu'à {date}", 'début décembre 2028', 'fr')).toBe("**Supportée** jusqu'à début décembre 2028");
  });

  it('places dates on the axis', () => {
    expect(axisPosition('2021-01-01')).toBe(0);
    expect(axisPosition('2011-01-05')).toBe(0);
    expect(axisPosition('2031-01-01')).toBe(1);
    expect(axisPosition('2026-01-01')).toBeCloseTo(0.5, 2);
  });
});

describe('structured data', () => {
  it('places the case study under the work page in its breadcrumb', () => {
    const [page, trail] = (
      pageGraph(fr, 'caseStudy', new URL('https://www.acolad.fr')) as {
        '@graph': [Record<string, unknown>, { itemListElement: { name: string; item: string }[] }];
      }
    )['@graph'];
    expect(page).toMatchObject({ '@type': 'WebPage', url: 'https://www.acolad.fr/missions/ovhcloud/' });
    expect(trail.itemListElement.map(({ item }) => item)).toEqual([
      'https://www.acolad.fr/',
      'https://www.acolad.fr/realisations/',
      'https://www.acolad.fr/missions/ovhcloud/',
    ]);
  });

  it('leaves placeholder answers and link syntax out of the FAQ', () => {
    for (const id of serviceIds) {
      const [, faq] = (serviceGraph(fr, id, new URL('https://www.acolad.fr')) as { '@graph': { mainEntity?: unknown[] }[] })['@graph'];
      const text = JSON.stringify(faq);
      expect(text).not.toMatch(/\]\(page:/);
      expect(text).not.toMatch(/\[[^\]\p{Ll}"]*\]/u);
      expect(faq!.mainEntity!.length).toBeGreaterThan(0);
    }
  });
});

describe('contact form endpoint', () => {
  const php = readFileSync(new URL('../../public/contact.php', import.meta.url), 'utf8');

  it('sends visitors back to the contact page of their language', () => {
    for (const lang of langs) expect(php).toContain(`'${lang}' => '${href('contact', lang)}'`);
  });

  it('sends to the company address, once it is filled in', () => {
    const recipient = php.match(/^const RECIPIENT = '([^']*)';$/m)?.[1];
    expect(['', business.email]).toContain(recipient);
  });

  it('reads every field the form posts', () => {
    for (const field of ['name', 'company', 'email', 'need', 'message']) expect(php).toContain(`'${field}' =>`);
    expect(php).toContain("$_POST['website']");
    expect(php).toContain("$_POST['lang']");
  });
});
