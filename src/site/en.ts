import type { SiteContent } from './types';

const email = 'contact@acolad.fr';

export const en: SiteContent = {
  lang: 'en',
  languageName: 'English',
  siteName: 'Acolad Développement',
  ui: {
    skipLink: 'Skip to content',
    mainNav: 'Main navigation',
    languageSwitch: 'Site language',
    openMenu: 'Open the menu',
    closeMenu: 'Close the menu',
    homeLink: 'Acolad Développement, home',
    technologies: 'Technologies',
    faqTitle: 'Frequently asked questions',
    processEyebrow: 'Process',
    servicePrefix: 'Service',
  },
  nav: { services: 'Services', work: 'Work', about: 'About', contact: 'Contact' },
  projects: {
    ovhcloud: { name: 'Mission OVHcloud', alt: 'Screenshot of the OVHcloud website' },
    docteurConso: { name: 'Docteur Conso', alt: 'Screenshot of the new Docteur Conso platform' },
    cnrs: { name: 'CNRS Images', alt: 'Screenshot of the CNRS Images platform' },
    obepine: { name: 'Obépine network', alt: 'Screenshot of the Obépine network platform' },
    issy: { name: 'City of Issy-les-Moulineaux', alt: 'Screenshot of the City of Issy-les-Moulineaux website' },
    syndex: { name: 'Syndex', alt: 'Screenshot of the Syndex website' },
    hospital: { name: 'American Hospital of Paris', alt: 'Screenshot of the American Hospital of Paris website' },
    meetToTravel: { name: 'Meet to Travel', alt: 'Screenshot of the Meet to Travel social network' },
    parisSaclay: { name: 'Paris-Saclay University', alt: 'Screenshot of the Paris-Saclay University website' },
  },
  cta: {
    title: 'Tasks to automate, an application to build, a site to host?',
    text: 'Describe what you need in a few lines. You get a first reply with the questions that help scope the next steps.',
    button: 'Talk about your project',
  },
  footer: {
    tagline:
      'Web development company since 2014: AI and automation, bespoke business applications, hosting and maintenance.',
    servicesTitle: 'Services',
    companyTitle: 'Company',
    contactTitle: 'Contact',
    location: 'Toulouse and Revel (Haute-Garonne, France)',
    copyright: 'Acolad Développement SASU',
    note: 'Static site, no advertising cookies',
  },
  home: {
    meta: {
      title: 'AI, bespoke applications and hosting in Toulouse',
      description:
        'Acolad Développement, in Toulouse since 2014: AI and automation (workflows, MCP server), bespoke business applications, hosting and maintenance.',
    },
    eyebrow: 'Web development and AI · Toulouse · since 2014',
    h1: 'Your tools connected to AI, your applications built to measure, hosted and maintained.',
    h1Muted: 'Your tools connected to AI,',
    punchlines: {
      pairs: [
        ['AI plugged into your tools.', 'Workflows, agents, MCP server.'],
        ['Tailor-made applications.', 'Designed for your trade.'],
        ['Hosted and maintained.', 'By the person who knows the code.'],
      ],
      pause: 'Pause the animation',
      play: 'Restart the animation',
    },
    lead: 'Acolad Développement connects AI to the tools your business already uses to automate what can be automated, builds the business applications you are missing, then hosts and maintains them. A single point of contact, within reach of small businesses.',
    primaryCta: 'Talk about your project',
    secondaryCta: 'See the work',
    clientsLabel: 'They have trusted Acolad',
    clientsPrevious: 'Previous logos',
    clientsNext: 'Next logos',
    clients: [
      { id: 'ovhcloud', name: 'OVHcloud' },
      { id: 'cnrs', name: 'CNRS Images' },
      { id: 'hospital', name: 'American Hospital of Paris' },
      { id: 'pantheonSorbonne', name: 'Université Paris 1 Panthéon-Sorbonne' },
      { id: 'eyFabernovel', name: 'EY Fabernovel' },
      { id: 'parisSaclay', name: 'Université Paris-Saclay' },
      { id: 'syndex', name: 'Syndex' },
      { id: 'muzeo', name: 'Muzéo' },
      { id: 'docteurConso', name: 'Docteur Conso' },
      { id: 'axess', name: 'Axess Open Web Services' },
      { id: 'issy', name: 'City of Issy-les-Moulineaux' },
      { id: 'humansConnexion', name: "Human's Connexion" },
      { id: 'makinaCorpus', name: 'Makina Corpus' },
    ],
    services: {
      eyebrow: 'Services',
      title: 'Three offers, from automation to hosting.',
      text: 'AI to automate, bespoke development for what does not exist yet, hosting and maintenance so that everything lasts. Each offer can be taken on its own; together, they avoid handovers between suppliers.',
    },
    method: {
      eyebrow: 'Method',
      title: 'From the need to operations, with the same contact throughout.',
      steps: [
        {
          title: 'Scoping',
          text: 'Understanding the need, the users and what already exists. A clear scope and estimate before starting.',
        },
        {
          title: 'Development',
          text: 'Short, regular, tested deliveries, visible on a staging environment.',
        },
        {
          title: 'Go-live',
          text: 'Automated deployment, with performance, security and accessibility checks.',
        },
        { title: 'Follow-up', text: 'Maintenance, changes and hosting: the same person after go-live.' },
      ],
    },
    work: {
      eyebrow: 'Work',
      title: 'Platforms in production, for public and private organisations.',
      link: 'All the work',
      items: [
        {
          project: 'cnrs',
          meta: '2020 – 2021 · Drupal, PHP, RGAA',
          text: "Technical lead and development of CNRS's photo and video platform.",
        },
        {
          project: 'issy',
          meta: 'Drupal, TypeScript, RGAA',
          text: "Technical lead and development of the city's website, to RGAA accessibility criteria.",
        },
        {
          project: 'hospital',
          meta: 'Drupal',
          text: "Technical lead and development of the hospital's public website.",
        },
      ],
    },
    company: {
      eyebrow: 'The company',
      title: 'A web development company, since 2014.',
      text: 'Acolad Développement was founded in 2014 by Raphaël Apard, a web developer for twenty years. You deal directly with the person who designs, builds and maintains your project.',
      link: 'More about the company',
      facts: [
        { label: 'Since', lines: ['2014'] },
        { label: 'Experience', lines: ['20 years of web application development'] },
        { label: 'Certifications', lines: ['Acquia Certified Developer, Opquast'] },
        { label: 'Location', lines: ['Toulouse, and remotely anywhere in France'] },
      ],
    },
  },
  services: {
    apps: {
      number: '02',
      name: 'Business applications',
      navLabel: 'Business applications',
      navText: 'Extranets, data platforms, back offices, portals.',
      card: {
        title: 'Business applications',
        text: 'Web tools built around your processes: extranets, data platforms, back offices, portals.',
        points: [
          'Audit, scoping and technical choices',
          'TypeScript, React, Next.js, Node.js, PHP',
          'Automated tests and continuous integration',
        ],
        link: 'Explore bespoke development',
      },
      contactOption: 'Build a business application',
      meta: {
        title: 'Bespoke business application development in Toulouse',
        description:
          'Design and development of bespoke business web applications: extranets, back offices, data platforms. TypeScript, React, Next.js, Node.js, PHP.',
      },
      eyebrow: 'Bespoke development',
      h1: 'Bespoke business applications, designed for the people who use them.',
      lead: 'When a spreadsheet or off-the-shelf software is no longer enough, Acolad Développement designs the web tool that fits your business: it implements your business rules, connects to your information system and grows with you.',
      cta: 'Describe your project',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Audit and scoping',
          text: 'Audit of what exists (code, security, RGAA, Opquast), workshops with users, business rules and a prioritised scope.',
        },
        { title: 'Architecture', text: 'Reasoned technical choices, made for the lifetime of the application.' },
        {
          title: 'Front-end and back-end development',
          text: 'React and Next.js interfaces, REST or GraphQL APIs, PostgreSQL or MySQL databases.',
        },
        {
          title: 'Integrations and AI',
          text: 'OAuth authentication, third-party APIs, CMS, data feeds, AI features (generation, translation, assistants).',
        },
        {
          title: 'Quality and delivery',
          text: 'Unit, integration and end-to-end tests with Playwright, code review, CI/CD.',
        },
        {
          title: 'Accessibility and performance',
          text: 'Interfaces built to RGAA criteria (French accessibility standard) and monitored on Core Web Vitals.',
        },
      ],
      process: {
        title: 'A project split into stages you can see and test.',
        steps: [
          {
            title: 'Audit and scoping',
            text: 'Need, users, constraints, state of what exists. The outcome: a scope, priorities and an estimate.',
          },
          {
            title: 'Mock-ups and prototype',
            text: 'Key screens validated with users before writing the code that will stay.',
          },
          {
            title: 'Iterative development',
            text: 'Regular deliveries to a staging environment, tested automatically.',
          },
          {
            title: 'Go-live and follow-up',
            text: 'Deployment, documentation, then maintenance and hosting if you wish.',
          },
        ],
      },
      showcase: {
        eyebrow: 'References',
        title: 'Business applications in production',
        kind: 'projects',
        items: [
          {
            project: 'docteurConso',
            meta: '2026 · Next.js, React, PostgreSQL',
            text: 'Rebuild of the sustainability indicators platform with Next.js and PostgreSQL.',
          },
          {
            project: 'obepine',
            meta: '2020 – 2021 · Drupal, PHP, TypeScript',
            text: 'Reporting platform for the national wastewater monitoring network: automated data processing, advanced permissions for partner laboratories.',
          },
        ],
      },
      faq: [
        {
          question: 'Who owns the code?',
          answer: 'You do. The source code is delivered in your repository, with its documentation and tests.',
        },
        {
          question: 'Can an existing application be taken over?',
          answer:
            'Yes, that is the purpose of [third-party application maintenance](page:tma): a takeover audit, then fixes and enhancements.',
        },
        {
          question: 'Can you audit an existing site or application?',
          answer:
            'Yes, before a rebuild, a takeover or a change of supplier: code, security, performance, RGAA accessibility and Opquast best practices, by an Opquast-certified developer. A prioritised report and action plan, from €300 excl. VAT for half a day.',
        },
        {
          question: 'Where is the application hosted?',
          answer:
            "On your own infrastructure, with your hosting provider, or as part of Acolad Développement's [hosting service](page:hosting).",
        },
      ],
    },
    tma: {
      name: 'Application maintenance',
      navLabel: 'Maintenance',
      navText: 'Takeover and maintenance of existing applications.',
      card: {
        title: 'Application maintenance',
        text: 'Takeover and maintenance of existing applications, including those built by another supplier.',
        points: [
          'Takeover audit and documentation',
          'Fixes and functional enhancements',
          'Security updates and version upgrades',
        ],
        link: 'Explore application maintenance',
      },
      contactOption: 'Hand over the maintenance of an application',
      meta: {
        title: 'Application maintenance for web applications in Toulouse',
        description:
          'Takeover and maintenance of existing web applications: takeover audit, fixes, enhancements, security updates. PHP, Node.js, React, Next.js, Angular.',
      },
      eyebrow: 'Third-party application maintenance',
      h1: 'Application maintenance: your web application taken over and put back on track.',
      lead: 'Your supplier has stopped, your developer has left or your in-house team no longer has the time? Acolad Développement takes over the maintenance of your web application: fixing, securing and improving it, without rewriting everything.',
      cta: 'Request a takeover audit',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Takeover audit',
          text: 'State of the code, dependencies, security and hosting. A report and a prioritised action plan.',
        },
        {
          title: 'Corrective maintenance',
          text: 'Diagnosis and correction of defects, with an automated test that stops them coming back.',
        },
        { title: 'Adaptive maintenance', text: 'New features and adaptations, estimated before work starts.' },
        {
          title: 'Preventive maintenance',
          text: 'Security updates, version upgrades of frameworks and dependencies.',
        },
        {
          title: 'Refactoring and tests',
          text: 'Gradual upgrading of the code, with tests added to the critical parts first.',
        },
        {
          title: 'Transparent tracking',
          text: 'Tracked tickets, a regular catch-up and a report of what has been done.',
        },
      ],
      process: {
        title: 'A takeover in four stages, with no service interruption.',
        steps: [
          { title: 'Audit', text: 'Review of the code and infrastructure, identification of risks, action plan.' },
          {
            title: 'Handover',
            text: 'Retrieval of the code, access rights and environments. A staging environment is set up.',
          },
          { title: 'Stabilisation', text: 'Urgent fixes, security updates, first automated tests.' },
          {
            title: 'Steady state',
            text: 'Ongoing maintenance and planned enhancements, at the pace of your business.',
          },
        ],
      },
      faq: [
        {
          question: 'Can an application built by someone else be taken over?',
          answer:
            'Yes, that is the principle of third-party application maintenance. The takeover audit shows both sides exactly what they are committing to.',
        },
        {
          question: 'Does everything need to be rewritten?',
          answer:
            'Rarely. The upgrade is done in steps, starting with whatever carries a risk: security, obsolete versions, parts without tests.',
        },
        {
          question: 'And if you change supplier?',
          answer: 'The code, documentation and access rights remain yours. Nothing is locked in.',
        },
      ],
    },
    migration: {
      name: 'Migration',
      navLabel: 'Migration',
      navText: 'Drupal, WordPress or SaaS to modern tools.',
      card: {
        title: 'Migration',
        text: 'Your Drupal or WordPress site, or a paid software subscription, moved to modern tools: managed in plain language through MCP, with a custom back office when one helps.',
        points: [
          'Drupal and WordPress to modern tools',
          'Managed through MCP, back office on request',
          'SaaS software replaced with custom tools',
        ],
        link: 'Explore migration',
      },
      contactOption: 'Migrate a site or an existing tool',
      meta: {
        title: 'Drupal, WordPress and SaaS migration to modern tools',
        description:
          'Migration of Drupal and WordPress sites and SaaS software to modern tools: managed through MCP, custom back office, content and SEO carried over.',
      },
      eyebrow: 'Migration',
      h1: 'Move to modern tools that you manage in plain language.',
      lead: 'A CMS that is heavy to maintain, plugins to update without end, a subscription that goes up every year: Acolad Développement moves your content and data to modern, fast and lean tools. You manage them by asking an AI assistant through an MCP server, and a custom back office is added when a screen is more practical.',
      cta: 'Discuss your migration',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Modern tools',
          text: 'Static sites or Astro, Next.js and Node.js applications: faster, more secure, with far fewer parts to update.',
        },
        {
          title: 'Managed through MCP',
          text: 'Edit a page, publish a news item or fix a price by asking Claude or another assistant: an MCP server gives the AI limited access to your content.',
        },
        {
          title: 'Back office on request',
          text: 'When a screen is more practical, a back office is built for your exact tasks, without the clutter of a general-purpose tool.',
        },
        {
          title: 'Content and data carried over',
          text: 'Pages, media, accounts and history extracted, cleaned and imported by script, checkable before the switch.',
        },
        {
          title: 'Search rankings kept',
          text: 'Every former address redirected to its new one, metadata and structured data carried over.',
        },
        {
          title: 'A lower cost',
          text: 'AI-assisted development makes custom work affordable: fewer subscriptions, less maintenance, and code that belongs to you.',
        },
      ],
      subServicesTitle: 'Three starting points',
      process: {
        title: 'A migration prepared and checked before the switch.',
        steps: [
          {
            title: 'Review of the existing setup',
            text: 'Content, features actually in use, integrations and current cost: subscriptions, licences, maintenance.',
          },
          {
            title: 'Target and estimate',
            text: 'The tools, how they are managed (MCP, back office or both) and an estimate set against what you pay today.',
          },
          {
            title: 'Migration on staging',
            text: 'Content and data imported by script, checked page by page, redirects ready.',
          },
          {
            title: 'Switch and follow-up',
            text: 'Go-live on an agreed date, with a way back, then maintenance and hosting if you wish.',
          },
        ],
      },
      faq: [
        {
          question: 'What does managing a site through MCP mean?',
          answer:
            'An MCP (Model Context Protocol) server lets an AI assistant such as Claude act on your site: create a page, edit a text, add an image. It defines exactly what the AI is allowed to do, and every change is reviewed before it goes live. See also [AI and automation](page:ai).',
        },
        {
          question: 'Can a classic admin interface be kept?',
          answer:
            'Yes. A custom back office is built for the tasks you do often, with only the fields and screens you need. It can sit alongside management through MCP.',
        },
        {
          question: 'What happens to addresses and search rankings?',
          answer:
            'Every former address is permanently redirected to its new one, and titles, descriptions and structured data are carried over. The list of redirects is checked after go-live.',
        },
        {
          question: 'How much does a migration cost?',
          answer:
            'It depends on the amount of content and the features to carry over. The review gives an estimate, set against what the existing setup costs over several years: licences, subscriptions, maintenance and hosting.',
        },
      ],
    },
    drupal: {
      name: 'Drupal migration',
      navLabel: 'Drupal',
      navText: 'From Drupal 7 to 10, to modern tools or Drupal 11.',
      card: {
        title: 'Drupal migration',
        text: 'Your Drupal site moved to modern tools, or upgraded to Drupal 11 when that is the right choice, by an Acquia-certified developer.',
        points: ['Drupal 7 to 10 to modern tools', 'Upgrade to Drupal 11', 'Maintenance during the transition'],
        link: 'Explore Drupal migration',
      },
      contactOption: 'Migrate or maintain a Drupal site',
      meta: {
        title: 'Drupal migration: to modern tools or to Drupal 11',
        description:
          'Migration of Drupal 7 to 10 sites by an Acquia-certified developer: to modern tools managed through MCP, or to Drupal 11.',
      },
      eyebrow: 'Drupal',
      h1: 'Drupal migration: to modern tools, or to Drupal 11.',
      lead: 'Drupal has been part of Acolad Développement since the start. When your version reaches its end of life, there are two ways forward: the upgrade to Drupal 11, or a migration to lighter tools, managed through MCP and a custom back office. The review compares both, and maintenance keeps the site secure during the transition.',
      cta: 'Get your Drupal site reviewed',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'To modern tools',
          text: 'A static site or an Astro or Next.js application in place of Drupal: faster, leaner, with no modules to update.',
        },
        {
          title: 'Or to Drupal 11',
          text: 'From Drupal 7, 8, 9 or 10 to Drupal 11: content, custom modules and theme, when Drupal remains the right tool.',
        },
        {
          title: 'Content carried over',
          text: 'Content types, taxonomies, media, users and translations carried over by script, with no retyping.',
        },
        {
          title: 'Managed through MCP',
          text: 'Your content edited by asking an AI assistant, or in a back office designed for your editors.',
        },
        {
          title: 'Maintenance during the transition',
          text: 'Security fixes for core and modules applied until the switch.',
        },
        {
          title: 'Headless Drupal',
          text: 'Keep Drupal as the content source and serve it through JSON:API to a React, Next.js or Astro site.',
        },
      ],
      versions: {
        eyebrow: 'Drupal versions',
        title: 'Where does your Drupal version stand?',
        text: 'A version past its end of life gets no more security fixes. Find yours.',
        status: {
          ended: '**End of life** since {date}',
          endingSoon: '**End of life soon**: {date}',
          supported: '**Supported** until {date}',
          current: '**Supported**, end of life not announced yet',
          upcoming: '**Coming**: release planned {date}',
        },
        dates: { day: '{date}', week: 'the week of {date}', earlyMonth: 'early {date}' },
        source:
          'Source: [official drupal.org schedule](https://www.drupal.org/about/core/policies/core-release-cycles/schedule), checked on {date}.',
      },
      process: {
        title: 'Two ways forward, priced side by side before you choose.',
        steps: [
          {
            title: 'Site review',
            text: 'Versions, modules, custom code, content and actual use. An assessment and priorities.',
          },
          {
            title: 'Choice of path',
            text: 'Drupal 11 or modern tools: both options priced, with their maintenance cost over several years.',
          },
          {
            title: 'Migration on staging',
            text: 'Content carried over by script, checked page by page, redirects ready. The current site stays maintained.',
          },
          { title: 'Switch and follow-up', text: 'Go-live on an agreed date, then maintenance and enhancements.' },
        ],
      },
      showcase: {
        eyebrow: 'References',
        title: 'Drupal sites for demanding institutions',
        kind: 'projects',
        items: [
          {
            project: 'cnrs',
            text: 'Migration of the media catalogue, custom roles and permissions, RGAA-compliant theme.',
          },
          {
            project: 'issy',
            text: "Technical lead and development of the city's website, integration to RGAA criteria.",
          },
          {
            project: 'syndex',
            text: 'Six-language Drupal 8 website for a consultancy serving employee representatives.',
          },
        ],
      },
      faq: [
        {
          question: 'Should you leave Drupal?',
          answer:
            'Not necessarily. For a site with many contributors, editorial workflows and fine-grained permissions, Drupal 11 remains a very good choice. For a simpler site, modern tools cost less to maintain and to host. The review prices both.',
        },
        {
          question: 'Your site is on Drupal 7, 8 or 9: what should you do?',
          answer:
            'These versions are no longer maintained by the community: Drupal 8 since 2021, Drupal 9 since 2023, Drupal 7 since January 2025. From Drupal 8 or 9, moving to Drupal 11 is a version upgrade; from Drupal 7, it is a migration, to Drupal 11 or to other tools.',
        },
        {
          question: 'Your site is on Drupal 10: what should you do?',
          answer:
            'Drupal 10 has no longer been maintained since 9 December 2026. Moving to Drupal 11 is a version upgrade, with no migration: replacement of deprecated code, updates of the modules and the theme. It is also the right time to ask whether Drupal is still the right tool.',
        },
        {
          question: 'Can a site built by another supplier be taken over?',
          answer:
            'Yes. Most of the sites taken over were created by an agency or an in-house team. The initial review is there to get to know the site.',
        },
      ],
    },
    wordpress: {
      name: 'WordPress migration',
      navLabel: 'WordPress',
      navText: 'Leave endless plugins and security holes behind.',
      card: {
        title: 'WordPress migration',
        text: 'Your WordPress site moved to modern tools: no more plugins to watch, a faster site, managed through MCP or in a custom back office.',
        points: ['Content, media and search rankings carried over', 'No more plugins or page builders', 'Managed through MCP, back office on request'],
        link: 'Explore WordPress migration',
      },
      contactOption: 'Migrate a WordPress site',
      meta: {
        title: 'WordPress migration to modern tools',
        description:
          'Migration of WordPress sites to modern tools: content and SEO carried over, no more plugins to update, managed through MCP or in a custom back office.',
      },
      eyebrow: 'WordPress',
      h1: 'WordPress migration: a faster, more secure site, with no plugins to watch.',
      lead: 'Plugins to update every week, a page builder that weighs the site down, security holes, premium licences to renew: Acolad Développement moves your WordPress site to modern tools. Content and search rankings are carried over, and you manage the site in plain language through MCP, or in a back office designed for your tasks.',
      cta: 'Get your WordPress site reviewed',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Content carried over',
          text: 'Posts, pages, media, categories and custom fields carried over by script from the database or the REST API.',
        },
        {
          title: 'No more plugins',
          text: 'Forms, caching, SEO, security: replaced with code under control, without dozens of updates to follow.',
        },
        { title: 'Performance', text: 'Light pages, built ahead of time, tracked on Core Web Vitals.' },
        {
          title: 'Managed through MCP',
          text: 'Publish a post or edit a page by asking Claude or another AI assistant.',
        },
        {
          title: 'Back office on request',
          text: "A simple screen for your editors' frequent tasks, without WordPress's crowded dashboard.",
        },
        {
          title: 'Search rankings kept',
          text: 'Addresses redirected, titles and descriptions carried over from your SEO plugin, sitemap rebuilt.',
        },
      ],
      process: {
        title: 'Your current site stays online until the switch.',
        steps: [
          {
            title: 'Site review',
            text: 'Plugins, theme, page builder, content, forms and traffic. What is really used, and what can go.',
          },
          {
            title: 'Target and estimate',
            text: 'The tools, how they are managed and an estimate set against the current cost: licences, maintenance, hosting.',
          },
          {
            title: 'Migration on staging',
            text: 'Content imported by script, checked page by page, redirects ready.',
          },
          { title: 'Switch and follow-up', text: 'Go-live on an agreed date, then maintenance and enhancements if you wish.' },
        ],
      },
      faq: [
        {
          question: 'Will editors have to change their habits?',
          answer:
            'A little, and usually for something simpler: asking the AI for a change in one sentence, or using a back office that shows only what they need. A handover session is planned at go-live.',
        },
        {
          question: 'What happens to search rankings?',
          answer:
            'Every existing address is redirected to its new one, and titles, descriptions and share images are carried over. A faster site usually ranks better.',
        },
        {
          question: 'What about a WooCommerce shop?',
          answer:
            'It is handled case by case: depending on the catalogue and payments, it moves to a suitable e-commerce solution or to a [custom application](page:apps). The review says which.',
        },
        {
          question: 'Can the site stay on WordPress?',
          answer:
            'Yes, if it is the right tool for you. [Application maintenance](page:tma) then takes care of the updates and security of the site.',
        },
      ],
    },
    replacement: {
      name: 'Replacement of existing tools',
      navLabel: 'Tool replacement',
      navText: 'Your SaaS subscriptions replaced with custom tools.',
      card: {
        title: 'Tool replacement',
        text: 'A paid SaaS product, licensed software or a spreadsheet that became critical, replaced with a custom tool you own, cheaper thanks to AI-assisted development.',
        points: ['Cost study: subscription against custom', 'Data and history carried over', 'No per-user licence'],
        link: 'Explore tool replacement',
      },
      contactOption: 'Replace paid software or a SaaS product',
      meta: {
        title: 'Replace SaaS software with a custom tool',
        description:
          'Replacement of SaaS products and licensed software with custom tools: cheaper thanks to AI, no per-user licence, your data in your hands.',
      },
      eyebrow: 'Tool replacement',
      h1: 'Replace your subscriptions with tools that belong to you.',
      lead: 'A CRM, a scheduling or quoting tool you only use part of, billed per user and dearer every year: with AI-assisted development, a custom tool limited to what you need now costs far less than it used to. Acolad Développement designs it, carries over your data and connects it to your other tools.',
      cta: 'Study a replacement',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Cost study',
          text: 'The subscription over several years set against development, hosting and maintenance. If the SaaS remains the best choice, the study says so.',
        },
        {
          title: 'Just what you need',
          text: 'The features you actually use, fitted to your business rules, without menus nobody opens.',
        },
        {
          title: 'Data carried over',
          text: 'Customers, records, history and documents retrieved by export or API, checked before the switch.',
        },
        {
          title: 'Connected to your tools',
          text: 'Email, accounting, calendar, website: through APIs, and through an MCP server to drive the tool from an AI assistant.',
        },
        {
          title: 'No per-user licence',
          text: 'A fixed hosting and maintenance cost, however many people use it.',
        },
        {
          title: 'Your data in your hands',
          text: 'Hosted in France, source code delivered to your repository: no more dependence on a vendor.',
        },
      ],
      process: {
        title: 'A gradual replacement, with no break for your teams.',
        steps: [
          { title: 'Inventory', text: 'The paid tools, their real cost and what your teams do with them day to day.' },
          {
            title: 'Comparative study',
            text: 'Cost of a custom tool against subscriptions, over several years, and which tools to replace first.',
          },
          {
            title: 'Development in batches',
            text: 'The essential screens first, tested by users on a staging environment.',
          },
          {
            title: 'Switch',
            text: 'Both tools side by side while you validate, data carried over, then the subscription is cancelled.',
          },
        ],
      },
      showcase: {
        eyebrow: 'Use cases',
        title: 'Tools often replaced with custom ones',
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: 'Sales follow-up and CRM',
            text: 'Contacts, follow-ups and opportunities in a simple tool linked to email, with no subscription per salesperson.',
          },
          {
            title: 'Scheduling and bookings',
            text: 'Calendars for teams, rooms or equipment, with the rules of your business.',
          },
          {
            title: 'Quotes, work orders and tracking',
            text: 'Documents generated from your data, prepared by AI and approved in one click.',
          },
        ],
      },
      faq: [
        {
          question: 'Does a custom tool really cost less?',
          answer:
            'Not always, and the study says so. It pays off when the subscription is billed per user, when only part of the features is used, or when the tool forces workarounds. AI-assisted development has sharply cut the cost of a focused tool.',
        },
        {
          question: 'What happens to the data?',
          answer:
            'It is exported from the current tool, checked and imported into the new one, hosted in France. It stays yours, in no proprietary format.',
        },
        {
          question: 'What if the tool needs to change?',
          answer:
            'It changes with you: new features priced before they start, as part of [application maintenance](page:tma) if you wish.',
        },
        {
          question: 'Can some SaaS products be kept?',
          answer:
            'Yes. The new tool connects to the ones that suit you through their API, and [AI and automation](page:ai) can link them together.',
        },
      ],
    },
    hosting: {
      number: '03',
      name: 'Hosting and maintenance',
      navLabel: 'Hosting and maintenance',
      navText: 'Run and maintained by the person who knows the code.',
      card: {
        title: 'Hosting and maintenance',
        text: 'Your sites and applications hosted, updated and maintained by the person who knows them: no passing the buck when there is an incident.',
        points: [
          'Hosted in France, backed up, monitored',
          'Security updates and version upgrades',
          'Takeover of existing applications and migrations',
        ],
        link: 'Explore hosting and maintenance',
      },
      contactOption: 'Host a site or an application',
      meta: {
        title: 'Hosting and maintenance for websites and web applications',
        description:
          'Hosting in France and maintenance of websites and web applications: go-live, backups, monitoring, security updates, application maintenance, migration.',
      },
      eyebrow: 'Hosting and maintenance',
      h1: 'Hosted and maintained by the person who knows your code.',
      lead: 'Acolad Développement hosts, updates and maintains the sites and applications it builds or takes over. When there is an incident, there is no need to work out whether the problem lies in the code or the server: the contact is the same.',
      cta: 'Request a proposal',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Go-live',
          text: 'Automated deployment from your repository, with a staging environment and a production one.',
        },
        {
          title: 'Backups and HTTPS',
          text: 'Files and databases backed up off site, restores tested, certificates renewed automatically.',
        },
        { title: 'Monitoring', text: 'Availability monitoring and alerts when there is an incident.' },
        {
          title: 'Security updates',
          text: 'System, PHP, Node.js and database on the server; framework, CMS and dependencies in the application.',
        },
        {
          title: 'Corrective and evolutive maintenance',
          text: 'Bugs fixed with a test that stops them coming back, enhancements estimated before they start.',
        },
        {
          title: 'Performance',
          text: 'Caching, compression and Apache or Nginx configuration tuned to your application.',
        },
      ],
      subServicesTitle: 'Maintenance and migration',
      process: {
        title: 'A prepared migration, a planned switchover.',
        steps: [
          {
            title: 'Review of the existing setup',
            text: 'Traffic, technologies, data volumes, constraints: what is needed to size the hosting.',
          },
          {
            title: 'Preparation',
            text: 'Environments, automated deployment, backups and monitoring in place before the switchover.',
          },
          {
            title: 'Switchover',
            text: 'Migration on an agreed date, at a low-traffic time, with a rollback option.',
          },
          { title: 'Operations', text: 'Monitoring, updates and interventions, with a regular report.' },
        ],
      },
      showcase: {
        eyebrow: 'Plans',
        title: 'Four plans, depending on what you host',
        kind: 'plans',
        items: [
          {
            title: 'Brochure site',
            text: 'For a presentation site.',
            prefix: 'from',
            price: '9',
            unit: '€ excl. VAT / month',
            points: ['Hosted in France', 'Daily off-site backup', 'SSL certificate included'],
          },
          {
            title: 'Drupal',
            text: 'For an institutional or editorial Drupal site, with its database.',
            prefix: 'from',
            price: '29',
            unit: '€ excl. VAT / month',
            points: ['Hosted in France', 'Daily off-site backup', 'SSL certificate included', 'Monitoring'],
          },
          {
            title: 'Business application',
            text: 'For an application with a database and automated deployment.',
            prefix: 'from',
            price: '29',
            unit: '€ excl. VAT / month',
            points: ['Hosted in France', 'Daily off-site backup', 'SSL certificate included', 'Monitoring'],
          },
          {
            title: 'Bespoke',
            text: 'For high traffic, several sites or specific constraints.',
            price: 'On quotation',
            points: [
              'Hosted in France',
              'Daily off-site backup',
              'SSL certificate included',
              'Monitoring',
              'Architecture sized after analysis',
            ],
          },
        ],
      },
      faq: [
        {
          question: 'Where is the data hosted?',
          answer: 'On servers located in France, with a French hosting provider. No data leaves the European Union.',
        },
        {
          question: 'Can a site that is already live be migrated?',
          answer: 'Yes. The site is installed and checked on the new hosting before the domain name is switched over.',
        },
        {
          question: 'What happens if there is an outage?',
          answer: 'An alert is raised automatically, so that action can be taken quickly.',
        },
        {
          question: 'Does hosting require a maintenance contract?',
          answer:
            'No, each can be taken on its own. But a hosted site without application updates ends up being a security problem: [application maintenance](page:tma) takes care of it, and [migration](page:migration) to modern tools reduces that work.',
        },
      ],
    },
    ai: {
      number: '01',
      name: 'AI and automation',
      navLabel: 'AI and automation',
      navText: 'AI plugged into your tools, to automate what can be automated.',
      card: {
        title: 'AI and automation',
        text: 'AI connected to the tools your business uses, to automate repetitive tasks and find information faster.',
        points: ['Automated workflows and agents', 'MCP server connected to your tools', 'Assistants on your data'],
        link: 'Explore AI and automation',
      },
      contactOption: 'Automate tasks with AI',
      meta: {
        title: 'AI and automation: workflows, agents, MCP server',
        description:
          'AI automation for small businesses: workflows, agents and an MCP server that connects AI to your tools (CRM, ERP, documents, email).',
      },
      eyebrow: 'AI and automation',
      h1: 'AI plugged into your tools, to automate what wastes your time.',
      lead: 'Double data entry, reminders, sorting requests, meeting notes: Acolad Développement connects AI to the tools your business already uses, through workflows and an MCP server, with safeguards and controlled costs. An approach within reach of small businesses.',
      cta: 'Explore a use case',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Automated workflows',
          text: 'Sequences triggered by an email, a form or a date: AI reads, sorts, summarises and passes on to the right tool.',
        },
        {
          title: 'Bespoke MCP server',
          text: 'An MCP (Model Context Protocol) server that gives AI controlled access to your tools: CRM, ERP, documents, email, tickets.',
        },
        {
          title: 'Multi-step agents',
          text: 'Multi-step tasks carried out end to end, with human validation at the moments that matter.',
        },
        {
          title: 'Assistants on your data',
          text: 'An assistant that answers from your documents and databases, and cites its sources.',
        },
        {
          title: 'AI in your applications',
          text: 'Generation, translation, summaries or classification added to a business application or a CMS already in production.',
        },
        {
          title: 'Safeguards',
          text: 'Limited permissions, logging, personal data protection, cost tracking and capping.',
        },
      ],
      process: {
        title: 'A prototype on your tools before any commitment.',
        steps: [
          { title: 'Use case', text: 'Finding the tasks where automation saves time, and setting the rest aside.' },
          {
            title: 'Prototype',
            text: 'A trial plugged into your real tools and data, to judge the quality and estimate the running cost.',
          },
          {
            title: 'Rollout',
            text: 'Workflows, MCP server or integration deployed and tested, with a fallback when errors occur.',
          },
          { title: 'Follow-up', text: 'Regular evaluation of the results, adjustment of prompts, models and permissions.' },
        ],
      },
      showcase: {
        eyebrow: 'Example uses',
        title: 'Three places where automation saves time',
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: 'Incoming requests',
            text: 'Emails and forms read, sorted and summarised, then passed on to the right tool or person, with a draft reply.',
          },
          {
            title: 'Tools connected through MCP',
            text: 'Query the CRM, the ERP or shared documents in natural language, from Claude or another assistant, without copying and pasting between tools.',
          },
          {
            title: 'Documents and reports',
            text: 'Meeting notes, summaries and reports prepared from your data, ready to review and send.',
          },
        ],
      },
      faq: [
        {
          question: 'What is an MCP server?',
          answer:
            'The Model Context Protocol is an open standard that lets an AI assistant use your tools: read a customer record, create a ticket, search for a document. The MCP server defines exactly what the AI is allowed to do, and nothing more.',
        },
        {
          question: 'Which tools can be connected?',
          answer:
            'Any tool with an API or a database: CRM, ERP, document management, email, ticketing, [business application](page:apps). The prototype starts with the one that saves the most time.',
        },
        {
          question: 'Is the data used to train the models?',
          answer:
            'That depends on the provider and the contract. The model and its hosting are chosen with this constraint in mind, and personal data is excluded or anonymised where necessary.',
        },
        {
          question: 'How much does AI cost to run?',
          answer:
            'The cost depends on the volume of requests and the model. It is estimated during the prototype, then tracked and capped in production.',
        },
      ],
    },
  },
  work: {
    meta: {
      title: 'Work: business applications and Drupal sites',
      description:
        'Projects delivered by Acolad Développement since 2014: CNRS Images, OVHcloud, City of Issy-les-Moulineaux, Obépine network, Docteur Conso, Syndex.',
    },
    eyebrow: 'Work',
    h1: 'Platforms in production, for public and private organisations.',
    lead: 'Business applications, institutional Drupal sites, data platforms: a selection of projects delivered since 2014, directly or on behalf of partner agencies.',
    caseStudyLink: 'Read the case study',
    items: [
      {
        project: 'cnrs',
        meta: '2020 – 2021 · via OWS · Drupal',
        text: "Technical lead and development of CNRS's photo and video platform.",
        points: [
          'Migration of the existing media catalogue to the new platform',
          'Custom roles and permissions for the editorial teams',
          'Twig / SCSS theme built to RGAA criteria',
        ],
        tags: ['Drupal', 'PHP', 'MySQL', 'Twig', 'SCSS'],
      },
      {
        project: 'ovhcloud',
        meta: '2023 – 2026 · Business applications',
        text: "Business features on OVHcloud's web platforms, from requirements to production.",
        points: [
          'React and Next.js applications, embedded in Drupal 10 and 11 or deployed separately',
          'End-to-end and integration tests with Playwright',
          'Optimisation of performance and response times',
        ],
        tags: ['TypeScript', 'React', 'Next.js', 'Drupal 10 / 11', 'Playwright'],
        caseStudy: true,
      },
      {
        project: 'issy',
        meta: 'via OWS · Drupal',
        text: "Technical lead and development of the city's website. Front-end integration in Twig, SCSS and TypeScript to RGAA accessibility criteria.",
        tags: ['Drupal', 'Twig', 'SCSS', 'TypeScript', 'RGAA'],
      },
      {
        project: 'obepine',
        meta: '2020 – 2021 · Université Paris 1 Panthéon-Sorbonne · Business applications',
        text: 'Reporting platform for the national wastewater monitoring network.',
        points: [
          'Automated data processing and recurring reports',
          'Advanced permission management for partner laboratories',
        ],
        tags: ['Drupal', 'PHP', 'Twig', 'TypeScript'],
      },
      {
        project: 'hospital',
        meta: 'via OWS · Drupal',
        text: "Technical lead and development of the hospital's public website.",
        tags: ['Drupal'],
      },
      {
        project: 'docteurConso',
        meta: '2026 · Toulouse · Business applications',
        text: 'Rebuild of the sustainability indicators platform with Next.js and PostgreSQL.',
        tags: ['Next.js', 'React', 'PostgreSQL', 'shadcn', 'Tailwind CSS'],
      },
    ],
    othersTitle: 'Other projects',
    others: [
      {
        project: 'syndex',
        meta: 'via Fabernovel · Drupal 8',
        text: 'Six-language Drupal 8 website for a consultancy serving employee representatives.',
      },
      {
        project: 'meetToTravel',
        meta: 'Drupal',
        text: 'Social network for meeting other travellers and finding travel companions.',
      },
      {
        project: 'parisSaclay',
        meta: 'Drupal',
        text: 'Bilingual institutional website of the university: news, courses, research and campus life.',
      },
    ],
  },
  caseStudy: {
    meta: {
      title: 'OVHcloud: React applications on Drupal data',
      description:
        'OVHcloud case study (2023-2026): React and TypeScript applications with Zustand, fed by Drupal 10/11, live content editing, Playwright tests.',
    },
    back: 'All the work',
    eyebrow: 'Case study · Business applications',
    h1: 'OVHcloud: React applications on Drupal data, with live content editing.',
    facts: [
      { label: 'Client', lines: ['OVHcloud'] },
      { label: 'Period', lines: ['2023 – 2026'] },
      { label: 'Role', lines: ['TypeScript / React development'] },
    ],
    stackTitle: 'Tech stack',
    stack: ['TypeScript', 'React', 'Next.js', 'Zustand', 'Drupal 10 / 11', 'PHP', 'Twig', 'SCSS', 'Playwright'],
    achievementsTitle: 'Achievements',
    achievements: [
      'React and Next.js applications deployed outside Drupal',
      'React applications embedded in Drupal 10 and 11',
      'End-to-end and integration tests with Playwright',
      'Optimisation of performance and response times',
    ],
    intro:
      "From 2023 to 2026, Acolad Développement worked with OVHcloud's web teams to design and deliver business features, from requirements to production.",
    sections: [
      {
        title: 'The context',
        paragraphs: [
          "OVHcloud's web platforms run on Drupal 10 and 11. Some of the business features take the form of React applications: some are embedded in Drupal, others are deployed separately and fed by a variety of data sources.",
        ],
      },
      {
        title: 'A React application fed by Drupal',
        paragraphs: [
          'The application is written in TypeScript with React, and its state is managed with Zustand. Its data comes from Drupal, which remains the working tool of the editorial teams.',
          'It brings live content editing to that Drupal data: contributors edit the content right where it is displayed.',
        ],
      },
      {
        title: 'Quality and ways of working',
        paragraphs: [
          'End-to-end and integration tests were set up and maintained with Playwright, alongside continuous work on performance: Core Web Vitals and response times.',
          'Code quality relied on reviews, refactoring and sharing good practices with the developers. The work was done in Scrum and Kanban, with the product, UX and business teams.',
        ],
      },
    ],
    next: { label: 'Next project', project: 'issy', link: 'View the project' },
  },
  about: {
    meta: {
      title: 'About Acolad Développement, a company founded in 2014',
      description:
        'Acolad Développement, a web development company founded in 2014 in Haute-Garonne by Raphaël Apard, an Acquia- and Opquast-certified full-stack developer.',
    },
    eyebrow: 'The company',
    h1: 'A web development company, since 2014.',
    lead: 'Acolad Développement connects AI to business tools, designs bespoke web applications, then hosts and maintains them, for businesses and institutions. The company is based in Haute-Garonne and works with clients all over France.',
    timeline: {
      eyebrow: 'Milestones',
      title: 'Twenty years of web development, more than ten of them self-employed.',
      items: [
        { year: '2006', text: 'First web development work in PHP, at Université Toulouse 1 Capitole.' },
        {
          year: '2011',
          text: 'Drupal development at an agency in Toulouse: Laboratoires Pierre Fabre, Aerospace Valley, labOrange.',
        },
        { year: '2014', text: 'Acolad Développement is founded.', highlight: true },
        {
          year: '2017',
          text: 'Start of five years training web developers at Simplon, alongside client projects.',
        },
        { year: '2023', text: "Three years with OVHcloud's web teams on React and Drupal applications." },
      ],
    },
    founder: {
      eyebrow: 'The founder',
      name: 'Raphaël Apard',
      text: 'A full-stack developer, Raphaël works across the whole life cycle of web applications: architecture, development, continuous integration, go-live and maintenance. He is the one who answers your messages, writes the code and follows your project over time.',
      portraitAlt: 'Portrait of Raphaël Apard',
    },
    commitments: {
      title: 'Four commitments',
      items: [
        { title: 'A single point of contact', text: 'No intermediary between you and the person who writes the code.' },
        {
          title: 'Code that stays yours',
          text: 'The repository, documentation and access rights belong to you. Nothing is locked in.',
        },
        {
          title: 'Quality you can verify',
          text: 'Automated tests, accessibility and Opquast good practices, measured rather than promised.',
        },
        {
          title: 'Clear estimates',
          text: 'Every enhancement is estimated before work starts, and the time spent is made visible.',
        },
      ],
    },
    technologies: {
      title: 'Technologies',
      groups: [
        {
          label: 'Front-end',
          items: ['TypeScript', 'React', 'Next.js', 'Angular', 'Zustand', 'Tailwind CSS', 'Sass/SCSS'],
        },
        {
          label: 'Back-end',
          items: ['Node.js', 'NestJS', 'Fastify', 'PHP', 'Symfony', 'Laravel', 'REST', 'GraphQL', 'OAuth/JWT'],
        },
        { label: 'CMS', items: ['Drupal', 'Drupal headless / JSON:API', 'Payload CMS', 'Strapi'] },
        { label: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Apache Solr'] },
        {
          label: 'Quality and delivery',
          items: ['CI/CD', 'Docker', 'Playwright', 'Vitest', 'Jest', 'Cypress', 'BackstopJS', 'Apache', 'Nginx'],
        },
      ],
    },
  },
  contact: {
    meta: {
      title: 'Contact: talk about your web project',
      description:
        'Contact Acolad Développement in Toulouse to automate with AI, build a business application, or host or maintain a site.',
    },
    eyebrow: 'Contact',
    h1: "Let's talk about your project.",
    lead: 'Tasks to automate, an application to build or take over, a site to host or maintain: a few lines are enough to get started.',
    details: {
      email: 'Email',
      phone: 'Phone',
      address: 'Locations',
      addressLines: ['Toulouse, Revel, and remotely anywhere in France'],
    },
    next: {
      title: 'To save time',
      steps: [
        'The context: who you are and what already exists.',
        'The goal: what the project should make possible.',
        'Known constraints: deadline, budget, required technologies.',
      ],
    },
    form: {
      name: 'Name',
      company: 'Company or organisation',
      email: 'Email',
      need: 'Your need',
      otherNeed: 'Other request',
      message: 'Your message',
      messageHint: 'Context, technologies in place, deadline: anything that helps give you a useful answer.',
      privacy: 'The information you enter is used only to answer your request. See the [legal notice](page:legal).',
      submit: 'Send the request',
      sent: 'Thank you, your message has been sent. You will get an answer at the address you gave.',
      failed: `Your message could not be sent. Try again in a moment, or write directly to [${email}](mailto:${email}).`,
    },
  },
  legal: {
    meta: {
      title: 'Legal notice',
      description: "Legal notice, personal data and cookies for Acolad Développement's website.",
    },
    h1: 'Legal notice',
    updated: 'Last updated: 17 November 2026',
    updatedAt: '2026-11-17',
    tocLabel: 'Contents',
    sections: [
      {
        id: 'publisher',
        title: 'Publisher',
        paragraphs: [
          '**Acolad Développement**, single-shareholder simplified joint-stock company (SASU) with a share capital of €1,000',
          'Registered office: 27 avenue de Sorèze, 31250 Revel, France',
          'Toulouse Trade and Companies Register (RCS) 807 777 917 · SIRET 807 777 917 00038',
          'EU VAT number: FR29807777917',
          `Phone: +33 6 13 78 91 34 · Email: [${email}](mailto:${email})`,
        ],
      },
      {
        id: 'publication-director',
        title: 'Publication director',
        paragraphs: ['Raphaël Apard, president of Acolad Développement.'],
      },
      {
        id: 'hosting',
        title: 'Hosting',
        paragraphs: [
          '**o2switch**, SAS with a share capital of €100,000, RCS Clermont-Ferrand 510 909 807',
          'Chemin des Pardiaux, 63000 Clermont-Ferrand, France',
          'Phone: +33 4 44 44 60 40 · [o2switch.fr](https://www.o2switch.fr)',
        ],
      },
      {
        id: 'intellectual-property',
        title: 'Intellectual property',
        paragraphs: [
          'The text, layout and photographs on this site belong to Acolad Développement unless stated otherwise. They may not be reproduced or reused without prior written permission.',
          'Client logos and screenshots remain the property of their respective owners. They are shown only to illustrate the work carried out.',
        ],
      },
      {
        id: 'personal-data',
        title: 'Personal data',
        paragraphs: [
          `This site has no user account. The contact form sends your message by email to Acolad Développement: it is not stored on the site. To limit abuse, a fingerprint of your IP address (not the address itself) is kept for one hour at most. The only other personal data processed is what you send by writing to [${email}](mailto:${email}), and the audience measurement data described below.`,
          'Data controller: Acolad Développement, represented by Raphaël Apard. Your emails are used only to answer your request and follow up the business relationship. They are kept for at most 3 years after the last exchange and are never passed on to third parties.',
          `Under the GDPR and the French Data Protection Act, you have the right to access, rectify, erase, restrict and port your data, and to object to its processing, as well as to set instructions for what happens to your data after your death. To exercise these rights, write to [${email}](mailto:${email}); you will get an answer within one month. You may also lodge a complaint with the [CNIL](https://www.cnil.fr/en/home), the French data protection authority.`,
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies and audience measurement',
        paragraphs: [
          'Visits are measured with Matomo, installed on a server run by Acolad Développement (stats.acolad.net, hosted in France by o2switch). The statistics are used only to understand how the site is used: they are not shared with third parties or combined with other data, IP addresses are anonymised and data is kept for at most 25 months.',
          "Matomo sets two cookies: `_pk_id` (visitor ID, 13 months) and `_pk_ses` (session, 30 minutes). Configured this way, this audience measurement is exempt from consent under the CNIL's guidelines. You can still opt out below: a `mtm_consent_removed` cookie (13 months) then remembers your choice.",
          'The language switch sets a `lang` cookie (12 months) that remembers your choice. No advertising or social media cookies are used.',
        ],
      },
    ],
    optOut: {
      label: 'Measure my visits with Matomo',
      on: 'Your visits are measured anonymously.',
      off: 'Your visits are no longer measured in this browser.',
      unavailable:
        'Audience measurement is not running in this browser (JavaScript turned off or a content blocker): your visits are not measured.',
    },
  },
  notFound: {
    meta: { title: 'Page not found', description: 'This page does not exist, or no longer exists.' },
    eyebrow: 'Error 404',
    h1: 'This page does not exist, or no longer does.',
    text: 'The address may have changed with the new version of the site. The pages listed alongside are a good place to start.',
    cta: 'Back to home',
    navLabel: 'Main pages',
  },
};
