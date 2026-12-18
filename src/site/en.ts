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
  nav: {
    services: 'Services',
    sectors: 'Industries',
    sectorsAll: 'All industries',
    guides: 'Guides',
    security: 'Security and data',
    work: 'Work',
    about: 'About',
    contact: 'Contact',
  },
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
    resourcesTitle: 'Resources',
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
        ['Hosted and maintained.', 'With the same contact throughout.'],
      ],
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
      subServicesTitle: 'Three kinds of projects',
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
            'An MCP (Model Context Protocol) server lets an AI assistant such as Claude act on your site: create a page, edit a text, add an image. It defines exactly what the AI is allowed to do, and every change is reviewed before it goes live. See [website administration via MCP](page:mcpAdmin).',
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
      subServicesTitle: 'Going live, maintenance and migration',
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
      subServicesTitle: 'Three uses ready to plug in',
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
            'That depends on the provider and the contract. The model and its hosting are chosen with this constraint in mind, and personal data is excluded or anonymised where necessary. See the [security and data](page:security) page.',
        },
        {
          question: 'How much does AI cost to run?',
          answer:
            'The cost depends on the volume of requests and the model. It is estimated during the prototype, then tracked and capped in production. Orders of magnitude are given in the guide [how much AI costs a small business](page:guideAiCost).',
        },
      ],
    },
    translation: {
      name: 'AI website translation',
      navLabel: 'AI translation',
      navText: 'Your site translated by AI, kept up to date with every change.',
      card: {
        title: 'AI website translation',
        text: 'The content of your site translated by AI into the languages of your customers, with your own vocabulary, and translated again with every change.',
        points: ['Pages, news, menus and metadata', 'Your brand glossary and tone', 'Review before publishing'],
        link: 'Discover AI translation',
      },
      contactOption: 'Translate a site with AI',
      meta: {
        title: 'AI website translation, reviewed and kept up to date',
        description:
          'AI translation of your website content: pages, news, multilingual SEO, brand glossary, review and a new translation with every change.',
      },
      eyebrow: 'AI translation',
      h1: 'Your site in the language of your customers, translated by AI and kept up to date.',
      lead: 'A classic translation is expensive and goes out of date as soon as the original text changes. Acolad Développement connects AI to your site: every page, news item or product sheet is translated with your vocabulary, reviewed if you wish, then translated again automatically whenever it changes.',
      cta: 'Translate your site',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'All the content',
          text: 'Pages, news, product sheets, menus, forms, image alternative texts, titles and descriptions for search engines.',
        },
        {
          title: 'Your vocabulary',
          text: 'A glossary of the terms of your trade, the words never to translate and the tone of your brand, applied to every translation.',
        },
        {
          title: 'Kept up to date',
          text: 'When a text changes in the original language, its translation is redone and flagged for review: no more versions drifting apart.',
        },
        {
          title: 'Review',
          text: 'Direct publishing for everyday content, review by you or by a translator of your choice for the pages that commit you.',
        },
        {
          title: 'Multilingual SEO',
          text: 'One address per language, hreflang tags, sitemap and translated metadata, to be found in every country.',
        },
        {
          title: 'On your current tool',
          text: 'Drupal, WordPress, static site or business application: translation plugs into what exists, without a redesign.',
        },
      ],
      process: {
        title: 'One language tried on your pages before translating the whole site.',
        steps: [
          { title: 'Inventory', text: 'Content to translate, target languages, volume and how often it changes.' },
          {
            title: 'Trial',
            text: 'A selection of pages translated with your glossary, to judge the quality and estimate the cost.',
          },
          {
            title: 'Set-up',
            text: 'Translation connected to your site, review workflow, addresses and tags for each language.',
          },
          { title: 'Follow-up', text: 'Glossary enriched with every correction, cost monitored and capped.' },
        ],
      },
      showcase: {
        eyebrow: 'References',
        title: 'Multilingual sites in production',
        kind: 'projects',
        items: [
          {
            project: 'syndex',
            meta: 'via Fabernovel · Drupal 8 · six languages',
            text: 'Drupal 8 site in six languages for a firm serving employee representatives.',
          },
          {
            project: 'parisSaclay',
            meta: 'Drupal · bilingual',
            text: 'Bilingual institutional website of the university: news, education, research and campus life.',
          },
        ],
      },
      faq: [
        {
          question: 'Is AI translation reliable?',
          answer:
            'Current models translate everyday texts well, especially with a glossary. Legal, sales or highly technical pages are still reviewed before publishing: that is what the review workflow is for.',
        },
        {
          question: 'How much does translation cost?',
          answer:
            'AI costs a few cents per page. The trial gives the real cost for your site; the calculation is detailed in the guide [how much AI costs a small business](page:guideAiCost).',
        },
        {
          question: 'Which languages?',
          answer:
            'All major languages, including those written right to left. Quality is best for the most widely used languages: the trial checks it on yours.',
        },
        {
          question: 'What about search rankings?',
          answer:
            'Each language has its own addresses, translated metadata and hreflang tags that tell search engines which version to show to whom.',
        },
        {
          question: 'Can a translation be corrected by hand?',
          answer: 'Yes. A manual correction is kept and added to the glossary, so the mistake does not come back.',
        },
      ],
    },
    mcpAdmin: {
      name: 'Website administration via MCP',
      navLabel: 'Administration via MCP',
      navText: 'Your site changed by asking AI.',
      card: {
        title: 'Administration via MCP',
        text: 'Publish a news item, change a price or replace a photo by asking Claude or another assistant, without opening a back office.',
        points: ['Limited rights, defined with you', 'Draft reviewed before publishing', 'Drupal, WordPress, static site or application'],
        link: 'Discover administration via MCP',
      },
      contactOption: 'Run a site via MCP',
      meta: {
        title: 'Run your website in plain language with an MCP server',
        description:
          'Bespoke MCP server to run your website from Claude or another assistant: pages, news, media, with limited rights and review before publishing.',
      },
      eyebrow: 'Administration via MCP',
      h1: 'Run your site by asking, without a back office.',
      lead: '“Add a news item about the March trade fair”, “set the training price to €450”, “replace the photo on the home page”: an MCP server lets Claude or another assistant act on your site, with only the rights you give it. No more menus to search, no tool to learn.',
      cta: 'Review your site',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Content and media',
          text: 'Create and edit pages, news, product sheets, images and documents, in every language of the site.',
        },
        {
          title: 'Limited rights',
          text: 'The MCP server exposes a closed list of actions: read, prepare a draft, publish. Nothing else is possible, even when asked.',
        },
        {
          title: 'Draft before publishing',
          text: 'Every change is prepared as a draft and shown before it goes live, except for the actions you allow to publish directly.',
        },
        {
          title: 'History and rollback',
          text: 'Every action is logged with its author; a previous version is restored with one request.',
        },
        {
          title: 'On your current site',
          text: 'Drupal and WordPress through their APIs, a static site through its Git repository, a business application through its own: no need to rebuild the site.',
        },
        {
          title: 'Back office as a complement',
          text: 'For repetitive tasks, a bespoke screen can live alongside the MCP server.',
        },
      ],
      process: {
        title: 'Rights defined with you before the first trial.',
        steps: [
          { title: 'Inventory', text: 'The changes you make often, who makes them, and which must stay reviewed.' },
          { title: 'MCP server', text: 'Actions, rights and log built for your site, tested on a copy.' },
          { title: 'Connection', text: 'The server connected to the assistant you already use, with one access per person.' },
          { title: 'Follow-up', text: 'Actions added as needs arise, log reviewed, rights adjusted.' },
        ],
      },
      showcase: {
        eyebrow: 'Example requests',
        title: 'What you can ask',
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: '“Publish the trade fair news with the attached photo”',
            text: 'The assistant creates the news item, resizes the image, writes its alternative text and shows you the draft.',
          },
          {
            title: '“Put the summer opening hours on every page”',
            text: 'The pages concerned are found, changed as drafts and listed for approval.',
          },
          {
            title: '“Which pages have not changed in a year?”',
            text: 'The MCP server also reads: an inventory of the site in one question, to decide what to refresh.',
          },
        ],
      },
      faq: [
        {
          question: 'Which assistant should I use?',
          answer:
            'Claude or any MCP-compatible assistant. The protocol is an open standard: the server stays the same if you change assistant. The guide [what is an MCP server](page:guideMcp) explains how it works.',
        },
        {
          question: 'Can AI break the site?',
          answer:
            'It can only do what the MCP server allows. The layout stays managed by the site, publications go through a draft and everything can be restored. The safeguards are detailed on the [security and data](page:security) page.',
        },
        {
          question: 'Do I need to change site?',
          answer:
            'Not necessarily. Drupal and WordPress expose APIs the MCP server relies on. And if a [migration](page:migration) is needed, you keep the same site, with its content, design and addresses: only the technology changes, for a faster site that is easier to maintain.',
        },
        {
          question: 'Can several people use it?',
          answer: 'Yes, each with their own access and rights: one person prepares, another publishes.',
        },
      ],
    },
    aiChanges: {
      name: 'AI-driven application changes',
      navLabel: 'AI-driven changes',
      navText: 'Your tool changed on request, approved in staging.',
      card: {
        title: 'Change your application without coding',
        text: 'You describe the change to Claude Code or Codex, it is deployed to staging, you test it, then you decide whether it goes to production.',
        points: ['Requests in plain language', 'Staging for every change', 'Go / no-go before production'],
        link: 'Discover AI-driven changes',
      },
      contactOption: 'Change an application yourself with AI',
      meta: {
        title: 'Change your application without coding, with AI',
        description:
          'Change your application by asking Claude Code or Codex: deployed to staging, approved by you, then a go / no-go before production.',
      },
      eyebrow: 'AI-driven changes',
      h1: 'Change your tool by asking, approve it in staging, decide when it goes live.',
      lead: 'Add a column, change a calculation rule, create an export: these small changes no longer need to wait for a developer. With a GitHub account and a Claude or ChatGPT subscription, you ask for the change in plain language; it is tested and deployed to staging, then goes to production only when you say go.',
      cta: 'Set up the workflow',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Requests in plain language',
          text: 'You describe the need to Claude Code or Codex, from the browser. The agent prepares the change separately, without touching production.',
        },
        {
          title: 'Automated tests',
          text: 'Every change runs the application’s tests. If a test fails, it goes no further.',
        },
        {
          title: 'Staging',
          text: 'The change is deployed to a staging address, with test data, so you can try it as a user would.',
        },
        {
          title: 'Go / no-go',
          text: 'You approve: the change goes to production. You decline: nothing changes, and you can ask for a fix.',
        },
        {
          title: 'Review when it matters',
          text: 'Sensitive changes (rights, personal data, payments, database structure) are reviewed by Acolad Développement before the go.',
        },
        {
          title: 'Rollback',
          text: 'Every release can be undone: the previous version is redeployed in a few minutes.',
        },
      ],
      process: {
        title: 'A workflow set up once, used for every change.',
        steps: [
          {
            title: 'Set-up',
            text: 'GitHub repository in your name, project rules for the agent, tests, staging and automated deployment.',
          },
          {
            title: 'Request',
            text: 'You describe the change to Claude Code or Codex; the agent codes, runs the tests and proposes the change.',
          },
          { title: 'Staging', text: 'The change is deployed to staging automatically, where you test it.' },
          { title: 'Go / no-go', text: 'Approved, it goes to production; declined, it is fixed or dropped.' },
        ],
      },
      showcase: {
        eyebrow: 'What it suits',
        title: 'Changes to ask for yourself',
        kind: 'cards',
        numbered: false,
        items: [
          { title: 'Forms and screens', text: 'Add a field, a column or a filter, change a label or a sort order.' },
          { title: 'Rules and calculations', text: 'Change a price scale, an alert threshold or a validation rule.' },
          { title: 'Exports and documents', text: 'Create an export, add information to a quote or a generated PDF.' },
        ],
      },
      faq: [
        {
          question: 'Do I need to know how to code?',
          answer:
            'No. You need to describe what you want and test the result in staging. The code, the tests and the deployment are handled by the agent and by the workflow in place.',
        },
        {
          question: 'What if the AI gets it wrong?',
          answer:
            'The change stays in staging until you approve it, tests block known regressions, and every release can be undone. The safeguards are detailed on the [security and data](page:security) page.',
        },
        {
          question: 'Which subscriptions are needed?',
          answer:
            'A GitHub account and a Claude subscription (for Claude Code) or ChatGPT subscription (for Codex), in your name. Setting up and following the workflow is quoted separately.',
        },
        {
          question: 'Which changes are better left to a developer?',
          answer:
            'Architecture changes, data migrations and anything touching security or payments. They go through [application maintenance](page:tma), with the same staging workflow.',
        },
        {
          question: 'What about an application I built myself with AI?',
          answer:
            'The same workflow is set up after a code audit: see [going live with an application built with AI](page:goLive).',
        },
      ],
    },
    goLive: {
      name: 'Going live with AI-built applications',
      navLabel: 'Going live with AI-built apps',
      navText: 'The application you built with AI, put online properly.',
      card: {
        title: 'Going live with AI-built apps',
        text: 'Built your application with Claude Code, Codex, Lovable or Bolt? It is audited, secured, hosted, and given a staging / production workflow so you can keep changing it.',
        points: ['Security audit of the generated code', 'Hosted in France, backed up', 'Staging, approval, go / no-go'],
        link: 'Discover going live',
      },
      contactOption: 'Take an AI-built application to production',
      meta: {
        title: 'Take an application built with AI to production',
        description:
          'Your application built with Claude Code, Codex, Lovable or Bolt audited, secured, hosted in France, with staging and a go / no-go before production.',
      },
      eyebrow: 'Going live with AI-built apps',
      h1: 'Your application built with AI, ready for real users.',
      lead: 'A prototype that works on your screen is not yet an application in production: accounts and rights, personal data, backups, load, updates. Acolad Développement audits the generated code, fixes what needs fixing, hosts it, and sets up the workflow that lets you keep changing it with AI without putting production at risk.',
      cta: 'Have your application audited',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Audit of the generated code',
          text: 'Security (authentication, rights, injections, exposed secrets), quality, dependencies and performance: a prioritised report, in plain language.',
        },
        {
          title: 'Fixes',
          text: 'Flaws and weak spots fixed before going live, with tests that keep them from coming back.',
        },
        {
          title: 'Hosting',
          text: 'Server in France, database backed up off site, HTTPS and monitoring, or staying on the platform where the application was built.',
        },
        {
          title: 'Staging and production',
          text: 'Two separate environments, each with its own data: trying on one side, users working on the other.',
        },
        {
          title: 'Release workflow',
          text: 'Git repository, automated tests and deployment: every change goes through staging and waits for your go.',
        },
        {
          title: 'Support',
          text: 'Project rules written for the AI agent, review of sensitive changes, and someone to call when the AI gets stuck.',
        },
      ],
      process: {
        title: 'From an application that works on your machine to one in production.',
        steps: [
          {
            title: 'Audit',
            text: 'Reading the code, dependencies and configuration; the fixes needed before going live, quoted.',
          },
          { title: 'Upgrade', text: 'Flaws fixed, secrets moved out of the code, tests added on critical paths.' },
          { title: 'Go-live', text: 'Staging and production set up, data moved over, domain name connected.' },
          {
            title: 'Ongoing workflow',
            text: 'You keep asking AI for changes; they go through staging, then through your go / no-go.',
          },
        ],
      },
      showcase: {
        eyebrow: 'The workflow',
        title: 'Every change follows the same path',
        kind: 'cards',
        numbered: true,
        items: [
          {
            title: 'Request',
            text: 'You describe the change to Claude Code, Codex or the tool that built the application. It is prepared separately, never directly in production.',
          },
          {
            title: 'Tests and staging',
            text: 'The automated tests pass, then the change is deployed to staging, where you try it.',
          },
          {
            title: 'Go / no-go',
            text: 'Approved, it goes to production; declined, it stays aside. A release can be undone in a few minutes.',
          },
        ],
      },
      faq: [
        {
          question: 'My application was built with Lovable or Bolt: is that possible?',
          answer:
            'Yes, as long as the code can be retrieved, by export or through GitHub. The application is then hosted outside the platform, or stays there if that is simpler.',
        },
        {
          question: 'Does everything need rewriting?',
          answer:
            'Rarely. Code generated by AI often works but is fragile in places: the audit says exactly what must be reworked before opening the application to users.',
        },
        {
          question: 'How much does going live cost?',
          answer:
            'The audit is quoted in advance according to the size of the application, the fixes afterwards. Hosting follows the [hosting plans](page:hosting).',
        },
        {
          question: 'Can I keep changing my application myself?',
          answer:
            'Yes, that is the point of the workflow: you stay in control, and staging protects production. The same workflow exists for [applications built by Acolad Développement](page:aiChanges).',
        },
        {
          question: 'Is my data safe?',
          answer: 'The points checked and the safeguards in place are detailed on the [security and data](page:security) page.',
        },
      ],
    },
    docAssistant: {
      name: 'Assistant on your documents',
      navLabel: 'Document assistant',
      navText: 'Answers from your documents, with their sources.',
      card: {
        title: 'Assistant on your documents',
        text: 'An assistant that answers questions from your teams or customers using your documents and databases, citing its sources.',
        points: ['Procedures, contracts, data sheets, knowledge bases', 'Sourced, checkable answers', 'Access rights respected'],
        link: 'Discover the document assistant',
      },
      contactOption: 'Build an assistant on your documents',
      meta: {
        title: 'AI assistant on your documents, with its sources',
        description:
          'An AI assistant that answers from your documents, procedures and internal databases, cites its sources and respects everyone’s access rights.',
      },
      eyebrow: 'Document assistant',
      h1: 'An assistant that knows your documents, and cites its sources.',
      lead: 'Internal procedures, contracts, technical sheets, past exchanges: the answer exists somewhere, but nobody knows where. Acolad Développement sets up an assistant that searches your documents, answers in plain language and shows where each answer comes from.',
      cta: 'Review your documents',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Your sources',
          text: 'Shared documents, document management, wiki, website, database or business application, updated automatically when they change.',
        },
        {
          title: 'Sourced answers',
          text: 'Every answer links to the passages used, to check in one click. With no source, the assistant says so rather than inventing.',
        },
        {
          title: 'Rights respected',
          text: 'Everyone only gets answers from the documents they are allowed to read.',
        },
        {
          title: 'Where you work',
          text: 'In Claude through an MCP server, on your intranet, in a business application or on your website for your customers.',
        },
        {
          title: 'Measured quality',
          text: 'A set of reference questions replayed at every change, to check that answers stay right.',
        },
        {
          title: 'Protected data',
          text: 'Hosting chosen for the sensitivity of the documents, a contract without training on your data, logged access.',
        },
      ],
      process: {
        title: 'Answers checked on your real questions before going live.',
        steps: [
          { title: 'Inventory', text: 'The useful documents, their formats, who can access them and the questions that come up.' },
          { title: 'Prototype', text: 'The assistant connected to a sample, tested on a list of real questions.' },
          { title: 'Go-live', text: 'All sources indexed, rights applied, assistant available where you work.' },
          { title: 'Follow-up', text: 'Unanswered questions analysed, sources completed, quality measured over time.' },
        ],
      },
      showcase: {
        eyebrow: 'Use cases',
        title: 'Three questions settled in seconds',
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: 'Internal procedures',
            text: '“How do I handle a credit note on an invoice already paid?”: the procedure, summarised, with a link to the document.',
          },
          {
            title: 'Customer support',
            text: 'Your customers’ frequent questions handled on your website, from your documentation, with a hand-over to a person.',
          },
          {
            title: 'Case files',
            text: '“What was agreed with this customer in 2024?”: the exchanges and documents of the file found and summarised.',
          },
        ],
      },
      faq: [
        {
          question: 'How is it different from a chatbot?',
          answer:
            'It only answers from your documents and cites its sources. When the information is not there, it says so instead of inventing an answer.',
        },
        {
          question: 'Which document formats?',
          answer:
            'PDF, Word, Excel, web pages, emails, content from document management or a database. Scanned documents go through text recognition.',
        },
        {
          question: 'Are my documents sent to an AI provider?',
          answer:
            'Only the passages useful to a question are, under a contract that rules out training. The details are on the [security and data](page:security) page.',
        },
        {
          question: 'Can it be connected to Claude?',
          answer:
            'Yes, through an [MCP server](page:guideMcp): your teams query the documents from the assistant they already use.',
        },
      ],
    },
    portals: {
      name: 'Client portals and extranets',
      navLabel: 'Portals and extranets',
      navText: 'An online space for your customers or partners.',
      card: {
        title: 'Client portals and extranets',
        text: 'A secure space where your customers, partners or members upload documents, follow their files and exchange with you.',
        points: ['Accounts, roles and fine-grained rights', 'Document upload and sharing', 'Request and case tracking'],
        link: 'Discover portals',
      },
      contactOption: 'Build a client portal or an extranet',
      meta: {
        title: 'Bespoke client portal and extranet',
        description:
          'Bespoke client portals and extranets: accounts and rights, document upload, case tracking, connected to your tools.',
      },
      eyebrow: 'Portals and extranets',
      h1: 'An online space for your customers, with no emails getting lost.',
      lead: 'Documents sent by email, statuses asked for by phone, files shared without control: a portal brings together in one place what you exchange with your customers, partners or members. Acolad Développement designs it around your files and connects it to your tools.',
      cta: 'Describe your portal',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Accounts and rights',
          text: 'Secure sign-in, roles by profile, and for each person access to their own files only.',
        },
        {
          title: 'Documents',
          text: 'Upload, filing, versions and signatures, with reminders when a document is missing.',
        },
        {
          title: 'Case tracking',
          text: 'Statuses, steps, deadlines and history visible to the customer, without having to call.',
        },
        {
          title: 'Messages and notifications',
          text: 'Exchanges attached to the file, email alerts at the right moments.',
        },
        {
          title: 'Connected to your tools',
          text: 'CRM, management software, accounting or document management: data flows without re-entry.',
        },
        {
          title: 'Accessible',
          text: 'Interfaces that meet the RGAA criteria, usable on a phone as well as a computer.',
        },
      ],
      process: {
        title: 'A portal opened to a few customers before opening it to all.',
        steps: [
          { title: 'Scoping', text: 'The profiles, the files, the documents exchanged and the tools to connect.' },
          { title: 'Mock-ups', text: 'The key screens approved with a few users before development.' },
          { title: 'Pilot', text: 'The portal opened to a small group of customers, adjusted from their feedback.' },
          { title: 'Opening', text: 'Accounts created, data moved over, then maintenance and changes.' },
        ],
      },
      showcase: {
        eyebrow: 'References',
        title: 'Platforms with advanced rights in production',
        kind: 'projects',
        items: [
          {
            project: 'obepine',
            meta: '2020 – 2021 · Drupal, PHP, TypeScript',
            text: 'Platform of the national wastewater monitoring network: spaces and advanced rights for partner laboratories.',
          },
          {
            project: 'cnrs',
            meta: '2020 – 2021 · Drupal, PHP, RGAA',
            text: 'CNRS photo and video platform: bespoke roles and rights for the editorial teams.',
          },
        ],
      },
      faq: [
        {
          question: 'Why not a simple file-sharing tool?',
          answer:
            'It is enough to exchange files. A portal adds what is specific to your business: the steps of your files, the documents expected, the reminders and the link with your tools.',
        },
        {
          question: 'Will my customers have to remember a password?',
          answer:
            'Not necessarily: sign-in by a link sent by email, with a Google or Microsoft account, or with a classic login, depending on your customers.',
        },
        {
          question: 'Are the documents safe?',
          answer:
            'Hosted in France, encrypted in transit, accessible according to each person’s rights, with an access log. See the [security and data](page:security) page.',
        },
        {
          question: 'Can the portal change after going live?',
          answer:
            'Yes, through [application maintenance](page:tma), or by asking AI for the changes yourself: see [AI-driven changes](page:aiChanges).',
        },
      ],
    },
    dataPlatforms: {
      name: 'Data platforms and dashboards',
      navLabel: 'Data and dashboards',
      navText: 'Your data gathered, calculated and presented.',
      card: {
        title: 'Data platforms',
        text: 'Your scattered data gathered in a platform that calculates it, presents it in dashboards and produces the recurring reports.',
        points: ['Automated imports and checks', 'Indicators and dashboards', 'Reports generated and shared'],
        link: 'Discover data platforms',
      },
      contactOption: 'Build a data platform',
      meta: {
        title: 'Bespoke data platform and dashboards',
        description:
          'Bespoke data platforms: automated imports, indicator calculation, dashboards and recurring reports, from your own sources.',
      },
      eyebrow: 'Data platforms',
      h1: 'Your indicators calculated and up to date, without rebuilding a spreadsheet every month.',
      lead: 'Exports to cross-check, fragile formulas, a report redone by hand every month: when data matters, a spreadsheet is no longer enough. Acolad Développement builds the platform that imports your data, calculates your indicators and presents them to those who need them.',
      cta: 'Talk about your data',
      coverTitle: 'What the service covers',
      cover: [
        {
          title: 'Automated imports',
          text: 'Files, APIs, databases or manual entry: your sources imported at regular intervals, checked and cleaned.',
        },
        {
          title: 'Indicators',
          text: 'Your calculation rules written once, tested and documented, instead of copied formulas.',
        },
        {
          title: 'Dashboards',
          text: 'Filterable charts and tables, suited to each profile: management, teams, partners.',
        },
        {
          title: 'Reports',
          text: 'Recurring reports generated automatically as PDF or online, with comments prepared by AI and reviewed.',
        },
        {
          title: 'Rights and sharing',
          text: 'Everyone sees the data that concerns them, outside partners included.',
        },
        {
          title: 'History',
          text: 'Data kept over time, to compare periods and follow trends.',
        },
      ],
      process: {
        title: 'One reliable indicator before adding others.',
        steps: [
          { title: 'Sources', text: 'The data available, its quality, its frequency and the indicators expected.' },
          { title: 'First indicator', text: 'A complete chain, from import to dashboard, validated on your figures.' },
          { title: 'Extension', text: 'The other indicators, reports and profiles added in stages.' },
          { title: 'Follow-up', text: 'Import checks, alerts on anomalies, changes.' },
        ],
      },
      showcase: {
        eyebrow: 'References',
        title: 'Data platforms in production',
        kind: 'projects',
        items: [
          {
            project: 'docteurConso',
            meta: '2026 · Next.js, React, PostgreSQL',
            text: 'Rebuild of the sustainability indicators platform in Next.js and PostgreSQL.',
          },
          {
            project: 'obepine',
            meta: '2020 – 2021 · Drupal, PHP, TypeScript',
            text: 'Automated data processing and recurring reports for the national wastewater monitoring network.',
          },
        ],
      },
      faq: [
        {
          question: 'Why not an off-the-shelf BI tool?',
          answer:
            'Sometimes that is the right answer, and scoping says so. A bespoke platform makes sense when the calculations are specific to your trade, when data must be entered or corrected, or when per-user licences weigh.',
        },
        {
          question: 'Can Excel stay?',
          answer: 'Yes, as a source or as an export. What matters is that calculations are no longer copied from one file to another.',
        },
        {
          question: 'Can AI query the data?',
          answer:
            'Yes: an [MCP server](page:guideMcp) lets you ask questions in plain language, with answers calculated by the platform, not estimated by AI.',
        },
        {
          question: 'Where is the data stored?',
          answer: 'In France, in a backed-up PostgreSQL database, or with your own host. See [hosting](page:hosting).',
        },
      ],
    },
  },
  sectors: {
    meta: {
      title: 'Industries: AI and bespoke tools by line of business',
      description:
        'What AI and bespoke tools change for law, accounting and consulting firms, training providers, estate agencies, builders, workshops and public bodies.',
    },
    eyebrow: 'Industries',
    h1: 'AI and bespoke tools, applied to your trade.',
    lead: 'The same building blocks (automation, MCP server, bespoke application) do not serve the same tasks from one trade to another. These pages start from your day-to-day work to show where they save time.',
    listTitle: 'Trades covered',
    other: {
      title: 'Your trade is not on the list?',
      text: 'These pages are examples, not a limit. Describe the tasks that take up your time: the reply says what [AI and automation](page:ai) or a [business application](page:apps) can change there, and what they will not.',
      cta: 'Describe your business',
    },
    servicesTitle: 'The services involved',
    relatedTitle: 'For your trade',
    items: {
      accounting: {
        name: 'Accounting firms',
        summary: 'Collecting documents, reminders, sorting emails and querying the firm’s tools in plain language.',
        link: 'See the use cases',
        meta: {
          title: 'AI and automation for accounting firms',
          description:
            'Automate document collection, reminders and email sorting in an accounting firm, with AI connected to your tools and a bespoke client portal.',
        },
        h1: 'Fewer reminders and less data entry, more time for advice.',
        lead: 'Missing documents to chase, emails to sort, the same client questions every month: a large part of a firm’s time goes into tasks AI can prepare. Acolad Développement connects it to your tools, with safeguards suited to professional secrecy.',
        cta: 'Talk about your firm',
        pains: {
          title: 'What takes time in a firm',
          items: [
            {
              title: 'Collecting documents',
              text: 'Statements, invoices and receipts to chase, client by client, at every closing and every filing.',
            },
            {
              title: 'The inbox',
              text: 'Dozens of messages a day to read, file, forward to the right colleague or handle.',
            },
            {
              title: 'Recurring questions',
              text: 'The same client requests, whose answer is in your procedures or in the file.',
            },
            {
              title: 'Tools that do not talk to each other',
              text: 'Accounting software, document management, email and tracking spreadsheets, with data re-entered between them.',
            },
          ],
        },
        useCases: {
          title: 'What AI and bespoke tools can take on',
          items: [
            {
              title: 'Automatic document reminders',
              text: 'Missing documents spotted for each file, personalised reminders sent and tracked, received documents filed.',
              service: 'ai',
            },
            {
              title: 'Incoming emails sorted',
              text: 'Each message read, filed by client and topic, summarised and forwarded, with a draft reply to approve.',
              service: 'ai',
            },
            {
              title: 'Answers to recurring questions',
              text: 'An assistant that answers colleagues from the firm’s procedures and internal notes, citing its sources.',
              service: 'docAssistant',
            },
            {
              title: 'Website news published in one request',
              text: 'Tax and payroll updates published on the firm’s website by asking the assistant, reviewed before going live.',
              service: 'mcpAdmin',
            },
            {
              title: 'Bespoke client portal',
              text: 'Document upload, engagement tracking, documents to sign and deadlines, in a space with your branding.',
              service: 'portals',
            },
            {
              title: 'A tracking tool instead of a subscription',
              text: 'The engagement-tracking spreadsheet or per-user software, replaced by a tool limited to what is used.',
              service: 'replacement',
            },
          ],
        },
        trust: {
          title: 'Professional secrecy first',
          text: 'The AI provider is chosen with a contract that rules out training on your data, the AI’s access is limited and logged, and personal data is left out when it is not needed. The details are on the [security and data](page:security) page.',
        },
        faq: [
          {
            question: 'Is it compatible with professional secrecy?',
            answer:
              'Yes, if the tools are chosen accordingly: a contract that rules out using the data for training, hosting in Europe when required, limited and logged access. These choices are made before the prototype, not after.',
          },
          {
            question: 'Do I need to change my accounting software?',
            answer:
              'No. Automation plugs into your current tools when they have an API or an export; otherwise it works alongside them, on email and documents.',
          },
          {
            question: 'Where to start?',
            answer:
              'With the most repetitive task, often document reminders or sorting emails. A prototype on your real tools shows the gain before any commitment.',
          },
          {
            question: 'How much does AI cost a firm?',
            answer:
              'The prototype is quoted in advance; AI in use costs from a few euros to a few dozen euros a month. The calculation is detailed in the guide [how much AI costs a small business](page:guideAiCost).',
          },
        ],
      },
      cutting: {
        name: 'Cutting workshops',
        summary: 'Quotes calculated from drawings, requests sorted, orders and machine schedules tracked in a bespoke tool.',
        link: 'See the use cases',
        meta: {
          title: 'Bespoke software and AI for cutting workshops',
          description:
            'Laser, plasma, waterjet or CNC: quotes from DXF drawings, sorted requests, order tracking and machine scheduling in a bespoke tool.',
        },
        h1: 'Quotes in a few minutes, orders tracked without spreadsheets.',
        lead: 'Drawings attached to emails, incomplete price requests, the machine schedule on a whiteboard: a cutting workshop spends a lot of time quoting and coordinating. Acolad Développement builds the tool that calculates quotes from drawings, and connects AI to incoming requests.',
        cta: 'Talk about your workshop',
        pains: {
          title: 'What takes time in a workshop',
          items: [
            {
              title: 'Quoting',
              text: 'Opening each drawing, measuring cutting lengths, counting pierces, applying the material and thickness price scale.',
            },
            {
              title: 'Incomplete requests',
              text: 'Missing material, thickness, quantity or lead time, to chase before a quote is possible.',
            },
            {
              title: 'Machine scheduling',
              text: 'Orders, rush jobs and sheet changes to arbitrate, often from memory or in a shared spreadsheet.',
            },
            {
              title: 'Customer follow-up',
              text: '“Where is my order?”: calls and emails that interrupt the workshop.',
            },
          ],
        },
        useCases: {
          title: 'What AI and bespoke tools can take on',
          items: [
            {
              title: 'Quote calculated from the drawing',
              text: 'DXF file uploaded, cutting length and number of pierces calculated, price scale applied: a quote ready to approve in a few minutes.',
              service: 'apps',
            },
            {
              title: 'Incoming requests sorted',
              text: 'Emails and forms read by AI: material, thickness, quantities and lead time extracted, missing information requested automatically.',
              service: 'ai',
            },
            {
              title: 'Orders and machine schedule',
              text: 'Orders, statuses and the load of each machine in one tool, with a portal where customers follow their order.',
              service: 'apps',
            },
            {
              title: 'Price scales changed without a developer',
              text: 'New material, new price, new export: asked for in plain language, tested in staging, live once you approve.',
              service: 'aiChanges',
            },
            {
              title: 'A tool instead of a heavy ERP',
              text: 'An ERP or quoting software billed per seat, replaced by a tool limited to the way you work.',
              service: 'replacement',
            },
            {
              title: 'A site translated for export',
              text: 'Materials, machine capabilities and the request form translated into the languages of your foreign customers.',
              service: 'translation',
            },
          ],
        },
        trust: {
          title: 'Your drawings and prices stay yours',
          text: 'The tool is hosted in France, the code belongs to you, and AI only accesses the information each task needs. Quote calculation stays a calculation, not an AI estimate. The details are on the [security and data](page:security) page.',
        },
        faq: [
          {
            question: 'Does AI calculate the quotes?',
            answer:
              'No: cutting length and pierces are calculated by a program from the drawing, exactly and reproducibly. AI reads the requests, spots missing information and writes the replies.',
          },
          {
            question: 'Which drawing formats?',
            answer:
              'DXF is read directly. DWG and 3D files (STEP) go through a conversion; a PDF or a photo of a sketch helps prepare the request, not quote it.',
          },
          {
            question: 'What if the workshop also bends or finishes parts?',
            answer: 'The tool follows your real operations (bending, tapping, finishing), with your own pricing rules.',
          },
          {
            question: 'Is it possible to start small?',
            answer: 'Yes, with quote calculation or request sorting, then order tracking. Each stage can be used on its own.',
          },
        ],
      },
      lawyers: {
        name: 'Law firms and notaries',
        summary: 'Case files summarised, records searched and drafts built from your templates, under professional secrecy.',
        link: 'See the use cases',
        meta: {
          title: 'AI for law firms and notary offices',
          description:
            'Case files summarised, records searched, drafts built from your templates: AI for lawyers and notaries, under professional secrecy.',
        },
        h1: 'Less time on the documents, more time on advice.',
        lead: 'Case files hundreds of pages long, searches through old deeds, first drafts that start from the same templates: part of the work of a firm or a notary office is reading and formatting. Acolad Développement puts AI to work on it, with safeguards suited to professional secrecy. Review and decisions stay yours.',
        cta: 'Talk about your firm',
        pains: {
          title: 'What takes time in a firm or a notary office',
          items: [
            {
              title: 'Reading the documents',
              text: "Submissions, contracts, correspondence and the other side's exhibits to read, summarise and file before the real work starts.",
            },
            {
              title: 'Searching the records',
              text: 'Finding a clause, a precedent or a similar deed in years of archives.',
            },
            {
              title: 'First drafts',
              text: 'Deeds, letters and submissions that always start from the same templates, adapted to the case.',
            },
            {
              title: 'Client requests',
              text: 'Appointments, documents to provide, progress updates: exchanges that interrupt substantive work.',
            },
          ],
        },
        useCases: {
          title: 'What AI and bespoke tools can take on',
          items: [
            {
              title: 'Case file summaries',
              text: 'A case file summarised in a few pages, with the timeline of events and a reference to every document cited.',
              service: 'ai',
            },
            {
              title: 'Search across your records',
              text: '"Find the commercial leases with a capped indexation clause": an assistant that searches your archives and cites its sources.',
              service: 'docAssistant',
            },
            {
              title: 'Drafts from your templates',
              text: 'Information from the file carried into your templates, for a first draft to review and complete.',
              service: 'ai',
            },
            {
              title: 'Secure client area',
              text: 'Documents uploaded by the client, case progress and papers to sign, with no attachments by e-mail.',
              service: 'portals',
            },
            {
              title: 'Data hosted in France',
              text: 'Servers in France, off-site backups and logged access for the tools that handle your files.',
              service: 'hosting',
            },
            {
              title: 'A website kept current without a webmaster',
              text: 'Legal news and expertise pages published by asking the assistant, reviewed before going live.',
              service: 'mcpAdmin',
            },
          ],
        },
        trust: {
          title: 'Professional secrecy first',
          text: 'The AI provider is chosen with a contract that rules out training on your data, European hosting is used when needed, and every access is logged. AI prepares; the professional reviews and signs. The details are on the [security and data](page:security) page.',
        },
        faq: [
          {
            question: 'Can AI draft a deed for me?',
            answer:
              'It prepares a first draft from your templates and the case file. The final wording, the checks and the responsibility stay with the professional.',
          },
          {
            question: 'Is it compatible with professional secrecy?',
            answer:
              'Yes, if the tools are chosen accordingly: a contract with no training on the data, suitable hosting, limited and logged access. These choices are made before the prototype.',
          },
          {
            question: 'Do I need to change my practice software?',
            answer:
              'No. The tools plug into your practice management software when it allows it, or work alongside it, on documents and e-mail.',
          },
          {
            question: 'Can AI get a summary wrong?',
            answer:
              'Yes, which is why every statement points to the document it comes from: checking takes one click, and the summary remains a working tool, not an opinion.',
          },
        ],
      },
      consulting: {
        name: 'Consulting firms',
        summary: 'A website in several languages, translated publications, a knowledge base, an extranet and engagement tools.',
        link: 'See the use cases',
        meta: {
          title: 'AI and bespoke tools for consulting firms',
          description:
            'Multilingual website, publications translated by AI, a searchable knowledge base, a client extranet and engagement dashboards.',
        },
        h1: 'Your expertise in every language, your deliverables found again.',
        lead: 'A website to keep current in several languages, studies to translate, years of deliverables nobody can find, clients to share documents and figures with: Acolad Développement works with consulting firms, as with Syndex for its Drupal website in six languages.',
        cta: 'Talk about your firm',
        pains: {
          title: 'What takes time in a consulting firm',
          items: [
            { title: 'Multiple languages', text: 'A website and publications to offer in several languages, and to keep aligned.' },
            {
              title: 'Knowledge capture',
              text: 'Years of engagements and deliverables, hard to find when preparing a proposal.',
            },
            {
              title: 'Exchanges with clients',
              text: 'Documents, versions and deliverables sent by e-mail, with no single place of reference.',
            },
            { title: 'Engagement figures', text: 'Tables rebuilt by hand for every steering committee.' },
          ],
        },
        useCases: {
          title: 'What AI and bespoke tools can take on',
          items: [
            {
              title: 'Multilingual website',
              text: 'The website and news translated by AI with your vocabulary, reviewed and kept current with every change.',
              service: 'translation',
            },
            {
              title: 'Searchable knowledge base',
              text: '"Which engagements covered this topic since 2020?": an assistant that searches your deliverables and cites its sources.',
              service: 'docAssistant',
            },
            {
              title: 'Client extranet',
              text: 'Deliverables, working documents and minutes shared with each client in a secure area.',
              service: 'portals',
            },
            {
              title: 'Engagement dashboards',
              text: "The engagement's figures computed from the client's data and presented at every committee.",
              service: 'dataPlatforms',
            },
            {
              title: 'Bespoke diagnostic tools',
              text: 'Questionnaires, calculators and analysis grids built for your method, used on engagements or by your clients.',
              service: 'apps',
            },
            {
              title: 'Translated publications',
              text: "Studies, notes and reports translated into your clients' languages, with your glossary.",
              service: 'translation',
            },
          ],
        },
        references: {
          title: 'A multilingual reference',
          items: [
            {
              project: 'syndex',
              meta: 'via Fabernovel · Drupal 8 · six languages',
              text: 'Drupal 8 website in six languages for a firm serving employee representatives.',
            },
          ],
        },
        trust: {
          title: 'Confidential engagements',
          text: "Your clients' documents are not used to train models, everyone only sees the engagements they work on, and every access is logged. The details are on the [security and data](page:security) page.",
        },
        faq: [
          {
            question: 'Is AI translation enough for publications?',
            answer:
              'For everyday content, yes, with a glossary. Studies and reports that commit the firm are still reviewed by a translator or a consultant who speaks the language.',
          },
          {
            question: 'Can old deliverables be found?',
            answer:
              "Yes, if they are reachable: shared drives, a document management system or archives. The assistant indexes them and respects everyone's access rights.",
          },
          {
            question: 'Does the website need rebuilding?',
            answer:
              'Not necessarily. Translation and MCP administration plug into the current website; if a [migration](page:migration) is needed, the website keeps its content, design and addresses.',
          },
          {
            question: 'Where to start?',
            answer: 'With the languages or the knowledge base, depending on which costs the most time today.',
          },
        ],
      },
      training: {
        name: 'Training providers',
        summary: 'Enrolments, agreements, certificates and Qualiopi evidence handled in a tool built around your rules.',
        link: 'See the use cases',
        meta: {
          title: 'Bespoke tool and AI for training providers',
          description:
            'Enrolments, agreements, notices, certificates and Qualiopi indicators: a bespoke tool and AI to lighten the paperwork of every course.',
        },
        h1: 'Less paperwork per session, Qualiopi evidence ready for the audit.',
        lead: 'Agreements, notices, attendance sheets, certificates, satisfaction surveys: every session produces the same documents, and every Qualiopi audit asks for proof of them. Acolad Développement builds the tool that generates them from your data, and plugs AI in where it saves time.',
        cta: 'Talk about your organisation',
        pains: {
          title: 'What takes time for a training provider',
          items: [
            {
              title: 'The documents of each session',
              text: 'Agreements, notices, attendance sheets and certificates to prepare, send and file, trainee by trainee.',
            },
            {
              title: 'Qualiopi evidence',
              text: 'Proof to gather for every indicator of the framework, often spread across several tools.',
            },
            {
              title: 'Surveys',
              text: 'Immediate and follow-up evaluations to send, chase and analyse to improve the courses.',
            },
            {
              title: 'Pay-per-use software',
              text: 'Management software billed per trainee or per session, only part of which is used.',
            },
          ],
        },
        useCases: {
          title: 'What AI and bespoke tools can take on',
          items: [
            {
              title: 'Enrolments and trainee area',
              text: 'Online enrolment, documents to provide, notices and course material in an area for each trainee.',
              service: 'portals',
            },
            {
              title: 'Documents generated automatically',
              text: 'Agreements, notices, certificates and attestations produced from the session, ready to sign and send.',
              service: 'apps',
            },
            {
              title: 'Qualiopi dashboard',
              text: 'Each indicator linked to the evidence the tool already produces, to prepare an audit without searching for everything.',
              service: 'dataPlatforms',
            },
            {
              title: 'Surveys analysed',
              text: "Trainees' free-text answers read and sorted by AI, with a summary of what to improve per course.",
              service: 'ai',
            },
            {
              title: 'Assistant on your course material',
              text: 'Trainees or trainers ask questions of your course material and procedures, with the sources cited.',
              service: 'docAssistant',
            },
            {
              title: 'A tool instead of a subscription',
              text: 'Management software billed per use, replaced by a tool limited to the way you work.',
              service: 'replacement',
            },
          ],
        },
        trust: {
          title: 'Trainee data protected',
          text: 'Hosting in France, access rights by profile, and personal data kept away from AI when it is not needed. The details are on the [security and data](page:security) page.',
        },
        faq: [
          {
            question: 'Does the tool guarantee Qualiopi certification?',
            answer:
              'No: certification depends on your practices and on the audit. The tool helps produce and find the evidence expected for each indicator.',
          },
          {
            question: 'Can the current data be carried over?',
            answer:
              'Yes: trainees, sessions, trainers and history are carried over from your tool or spreadsheets, and checked before the switch.',
          },
          {
            question: 'What about electronic signatures?',
            answer:
              'They are added through a dedicated service: agreements and attendance sheets signed online, attached to the session.',
          },
          {
            question: 'Where to start?',
            answer:
              'With the session documents, often the biggest time saver. The Qualiopi dashboard then builds on what they produce.',
          },
        ],
      },
      realEstate: {
        name: 'Real estate and lettings',
        summary: 'Listings written and translated, enquiries sorted, an owner area and answers for tenants.',
        link: 'See the use cases',
        meta: {
          title: 'AI and bespoke tools for estate agencies',
          description:
            'Listings written and translated by AI, enquiries sorted, a website updated on request, an owner area: for estate and letting agencies.',
        },
        h1: 'Listings ready in minutes, enquiries sorted before you read them.',
        lead: 'Listings to write for every property and to translate for foreign buyers, dozens of enquiries to qualify, tenants asking about the lease: an agency or a property manager spends a lot of time writing and answering. Acolad Développement plugs AI into these tasks and builds the tools that are missing.',
        cta: 'Talk about your agency',
        pains: {
          title: 'What takes time in an agency',
          items: [
            { title: 'Listings', text: 'Descriptions to write for every property, then to adapt for each portal and each language.' },
            {
              title: 'Incoming enquiries',
              text: 'Portal contacts, e-mails and calls to qualify: budget, area, timing, financing.',
            },
            {
              title: "Tenants' questions",
              text: 'Charges, notice, repairs, insurance: the answers are in the lease or the building rules, but they have to be found.',
            },
            {
              title: 'Reporting to owners',
              text: 'Rents, works, reminders and documents to send regularly to each owner.',
            },
          ],
        },
        useCases: {
          title: 'What AI and bespoke tools can take on',
          items: [
            {
              title: 'Listings written',
              text: 'From the property sheet and your viewing notes, a listing in your style, to review before publication.',
              service: 'ai',
            },
            {
              title: 'Listings translated',
              text: "Listings and the website's pages translated for foreign buyers, kept current with every change.",
              service: 'translation',
            },
            {
              title: 'Enquiries qualified',
              text: 'Every enquiry read by AI: budget, area, criteria and timing extracted, a reply prepared, the contact passed to the right agent.',
              service: 'ai',
            },
            {
              title: 'Agency website updated on request',
              text: 'New properties, sold properties, news: published by asking the assistant, reviewed before going live.',
              service: 'mcpAdmin',
            },
            {
              title: 'Owner area',
              text: 'Management reports, rent receipts, works and documents in an online area, without sending them one by one.',
              service: 'portals',
            },
            {
              title: 'Answers for tenants',
              text: 'An assistant that answers from the lease, the building rules and your procedures, citing its sources.',
              service: 'docAssistant',
            },
          ],
        },
        trust: {
          title: "Your clients' data protected",
          text: 'Hosting in France, limited access, and personal data kept away from AI when it is not needed. The details are on the [security and data](page:security) page.',
        },
        faq: [
          {
            question: 'Are generated listings compliant?',
            answer:
              'Mandatory information (energy ratings, fees, price) comes from the property sheet, not from AI. The listing is reviewed before publication.',
          },
          {
            question: 'Do I need to change my agency software?',
            answer:
              'No. The tools plug into your software when it has an API or an export; otherwise they work alongside it, on e-mail and documents.',
          },
          {
            question: 'Which languages for listings?',
            answer:
              'All major languages. The translation uses your vocabulary and is reviewed for featured listings.',
          },
          {
            question: 'Where to start?',
            answer:
              'With writing listings or sorting enquiries: two daily tasks where the time saved shows in the first week.',
          },
        ],
      },
      construction: {
        name: 'Builders and trades',
        summary: 'Quotes prepared from photos and measurements, dictated site reports, job tracking.',
        link: 'See the use cases',
        meta: {
          title: 'AI and bespoke tools for builders and trades',
          description:
            'Quotes prepared from photos and measurements, dictated site reports, job tracking and a client area: AI and bespoke tools for construction.',
        },
        h1: 'Fewer evenings on quotes, site reports done on site.',
        lead: 'Quotes priced in the evening, reports written after the day, photos to file, clients to keep informed: the paperwork of a building business often happens after work. Acolad Développement plugs AI into these tasks and builds the tool suited to your jobs.',
        cta: 'Talk about your business',
        pains: {
          title: 'What takes time in a building business',
          items: [
            { title: 'Quotes', text: 'Measurements, quantities and prices to go over for every quote, often in the evening or at weekends.' },
            {
              title: 'Site reports',
              text: 'Site meetings, snags and decisions to write up and send afterwards.',
            },
            {
              title: 'Job tracking',
              text: 'Schedule, crews, material orders and photos spread across phones, notebooks and spreadsheets.',
            },
            {
              title: 'Clients',
              text: 'Calls to ask how the job is going, documents to send more than once.',
            },
          ],
        },
        useCases: {
          title: 'What AI and bespoke tools can take on',
          items: [
            {
              title: 'Quotes prepared from photos',
              text: 'Photos, voice notes and measurements turned into a draft quote from your price list, to check before sending.',
              service: 'ai',
            },
            {
              title: 'Dictated site reports',
              text: 'A voice message on site becomes a structured report, with snags and actions, sent to the right people.',
              service: 'ai',
            },
            {
              title: 'Job tracking',
              text: 'Schedule, crews, orders, photos and snags in one tool, usable on a phone.',
              service: 'apps',
            },
            {
              title: 'Client area',
              text: "The job's progress, photos, documents and invoices in an online area for each client.",
              service: 'portals',
            },
            {
              title: 'Price list changed without a developer',
              text: 'New supplier prices, new items: asked for in plain language, tested in staging, live when you approve.',
              service: 'aiChanges',
            },
            {
              title: 'A tool instead of a subscription',
              text: 'Quoting and invoicing software billed per user, replaced by a tool limited to your trade.',
              service: 'replacement',
            },
          ],
        },
        trust: {
          title: 'Your prices and jobs stay yours',
          text: "The tool is hosted in France, the code belongs to you, and a quote's prices come from your price list, not from an AI estimate. The details are on the [security and data](page:security) page.",
        },
        faq: [
          {
            question: 'Can AI price a job from a photo?',
            answer:
              'It helps prepare the quote: spotting the items, picking up your notes and measurements. Quantities are checked on site and prices come from your price list; the quote is always reviewed before sending.',
          },
          {
            question: 'Will my crews have to learn a new tool?',
            answer:
              'As little as possible: a voice message or a photo is enough for most uses, and the screens are limited to what is useful on site.',
          },
          {
            question: 'Is a connection needed on site?',
            answer:
              'The tool works on a phone; entries made offline can be sent once the network is back, if this is planned from the start.',
          },
          {
            question: 'Is it possible to start small?',
            answer:
              'Yes, with dictated reports or quotes, then job tracking. Each stage is usable on its own.',
          },
        ],
      },
      publicSector: {
        name: 'Local authorities and public bodies',
        summary: 'Drupal websites migrated and maintained, RGAA accessibility, multiple languages, easier publishing for departments.',
        link: 'See the use cases',
        meta: {
          title: 'Websites for local authorities and public bodies',
          description:
            'Drupal website migration and maintenance, RGAA accessibility, multilingual websites and hosting in France for local authorities and public bodies.',
        },
        h1: 'Public websites that are accessible, up to date and easy to run.',
        lead: 'A Drupal website at end of life, RGAA compliance to reach, content to offer in several languages, departments that want to publish without going through the webmaster: Acolad Développement has worked with public bodies since 2014, directly or on behalf of agencies, including on the websites of the city of Issy-les-Moulineaux, Université Paris-Saclay and the CNRS.',
        cta: 'Talk about your website',
        pains: {
          title: 'What weighs on a public website',
          items: [
            {
              title: "Drupal's end of life",
              text: 'A version that no longer gets security fixes, and a migration to plan on a tight budget.',
            },
            {
              title: 'Accessibility',
              text: 'A legal duty to comply with the RGAA, an accessibility statement to publish and content to fix.',
            },
            {
              title: 'Multiple languages',
              text: 'Pages to offer in several languages for foreign audiences, and to keep current.',
            },
            {
              title: 'Publishing',
              text: 'Departments that depend on a webmaster for every news item or update.',
            },
          ],
        },
        useCases: {
          title: 'What AI and bespoke tools can take on',
          items: [
            {
              title: 'Drupal migration',
              text: 'Drupal 7 to 10 migrated to Drupal 11 or to lighter tools, content and addresses carried over, by an Acquia-certified developer.',
              service: 'drupal',
            },
            {
              title: 'RGAA compliance',
              text: 'Audit, fixes to the theme and templates, then maintenance so new pages stay compliant.',
              service: 'tma',
            },
            {
              title: 'Multilingual website',
              text: 'Pages, news and procedures translated by AI with your vocabulary, reviewed, and translated again with every change.',
              service: 'translation',
            },
            {
              title: 'Publishing by departments',
              text: 'Staff publish a news item or update a page by asking the assistant, with a review before going live.',
              service: 'mcpAdmin',
            },
            {
              title: 'Citizen portals',
              text: 'Procedures, applications and request tracking in an accessible online area.',
              service: 'portals',
            },
            {
              title: 'Hosting in France',
              text: 'Servers in France, off-site backups, monitoring and security updates.',
              service: 'hosting',
            },
          ],
        },
        references: {
          title: 'Public websites in production',
          items: [
            {
              project: 'issy',
              meta: 'via OWS · Drupal, TypeScript, RGAA',
              text: "Technical lead and development of the city's website, to RGAA accessibility criteria.",
            },
            {
              project: 'parisSaclay',
              meta: 'Drupal · bilingual',
              text: "The university's bilingual institutional website: news, courses, research and campus life.",
            },
            {
              project: 'cnrs',
              meta: '2020 – 2021 · via OWS · Drupal',
              text: "Technical lead and development of CNRS's photo and video platform.",
            },
          ],
        },
        trust: {
          title: 'Public data hosted in France',
          text: 'Hosting in France, logged access, a GDPR-compliant processing agreement, and AI used only where it is supervised. The details are on the [security and data](page:security) page.',
        },
        faq: [
          {
            question: 'Should the website stay on Drupal?',
            answer:
              'Not necessarily. The [Drupal migration](page:drupal) page compares moving up to Drupal 11 with switching to lighter tools, and their cost over several years.',
          },
          {
            question: 'Does the RGAA apply to every public website?',
            answer:
              'Public services and local authorities are subject to it, as are some companies. The audit gives the current compliance rate and the priority fixes.',
          },
          {
            question: 'Is AI compatible with a public service?',
            answer:
              'Yes, if it is supervised: personal data kept out, suitable hosting, human review before publication, and users told when they are talking to an AI.',
          },
          {
            question: 'Can you work with an agency?',
            answer:
              'Yes, as on several references: Acolad Développement works directly or on behalf of partner agencies.',
          },
        ],
      },
    },
  },
  guides: {
    meta: {
      title: 'Guides: AI, MCP servers and website migration',
      description:
        'Guides for informed decisions: what an MCP server is, how much AI costs a small business, how to leave WordPress without losing traffic.',
    },
    eyebrow: 'Guides',
    h1: 'Clear answers before you start.',
    lead: 'What an MCP server is, what AI really costs, how to leave WordPress: the questions asked most often before a project, with concrete answers and orders of magnitude.',
    listTitle: 'All guides',
    readLink: 'Read the guide',
    updated: 'Updated {date}',
    keyPointsTitle: 'In short',
    servicesTitle: 'Related services',
    othersTitle: 'Other guides',
    relatedTitle: 'Going further',
    items: {
      guideMcp: {
        name: 'What is an MCP server?',
        summary: 'The standard that lets an AI assistant use your tools, explained without jargon, with its uses and its risks.',
        meta: {
          title: 'MCP server: definition, uses and security for a business',
          description:
            'What an MCP server (Model Context Protocol) is, what it lets you do with Claude or another assistant, and how to use it safely in a business.',
        },
        h1: 'What is an MCP server, and what is it for in a business?',
        lead: 'An AI assistant can write and summarise, but it sees neither your customers, nor your files, nor your website. The Model Context Protocol (MCP) is the standard that gives it controlled access to your tools. Here is what it allows, how it works and how to use it safely.',
        updatedAt: '2026-12-18',
        readingTime: '6 min read',
        keyPoints: [
          'MCP is an open standard that connects an AI assistant to your tools.',
          'The MCP server defines exactly what the AI is allowed to do.',
          'The same server works with Claude and other compatible assistants.',
          'Security rests on limited rights, human approval and a log.',
        ],
        sections: [
          {
            title: 'The problem MCP solves',
            paragraphs: [
              'Without MCP, using AI on your data means copy and paste: export a table, paste it into the conversation, copy the answer back into the tool. It is slow, error-prone, and until now every tool needed its own integration with every assistant.',
              'The Model Context Protocol, published by Anthropic at the end of 2024 and then adopted by most major assistants and development tools, sets a common way to connect a tool to an AI. A tool connected once is connected for every compatible assistant.',
            ],
          },
          {
            title: 'How it works',
            paragraphs: [
              'Three parts are involved: the assistant (Claude, for example), the MCP server, and the tool (CRM, website, database). The MCP server describes a list of possible actions to the assistant: “find a customer”, “create a news draft”, “list unpaid invoices”.',
              'When you ask a question, the assistant picks the useful action, the server runs it on your tool with its own rights and returns the result. The assistant never touches the database directly: it goes through the actions the server exposes, and only those.',
            ],
          },
          {
            title: 'What it allows, in practice',
            paragraphs: [
              'Query your tools in plain language: “which quotes sent last month got no reply?”. Act on them: create a ticket, update a record, publish a page. Chain several tools in one request: read an email, find the customer in the CRM, prepare the reply.',
              'It is also a new way to run a website: instead of a back office, you ask the assistant for the change. See [website administration via MCP](page:mcpAdmin).',
            ],
          },
          {
            title: 'Existing server or bespoke?',
            paragraphs: [
              'Many vendors already publish an official MCP server for their software: that is the first place to look. Enabling it in the assistant is often enough.',
              'A bespoke server makes sense for an internal tool or a business application, to combine several tools in one action, or to restrict rights more finely than the vendor’s server: read-only on some data, publishing reserved to some people.',
            ],
          },
          {
            title: 'The risks, and how to control them',
            paragraphs: [
              'The first risk is giving too many rights: a server that can delete everything will end up doing it on a misunderstood request. The rule is to expose as few actions as possible, read-only by default.',
              'The second is prompt injection: an email or a web page read by the AI can contain malicious instructions. Actions that commit you (sending, publishing, paying, deleting) therefore go through human approval, and every action is logged. The safeguards are detailed on the [security and data](page:security) page.',
            ],
          },
          {
            title: 'Where to start',
            paragraphs: [
              'Pick a repetitive task that today means switching from one tool to another, check whether the vendor already offers an MCP server, then try it read-only before allowing any write. A prototype connected to your real tools is enough to judge the value: that is the approach of the [AI and automation](page:ai) service.',
            ],
          },
        ],
      },
      guideAiCost: {
        name: 'How much does AI cost a small business?',
        summary: 'Subscriptions, usage, set-up: the three cost items, with figures and orders of magnitude.',
        meta: {
          title: 'How much does AI cost a small business? The figures',
          description:
            'Subscriptions, API usage costs and set-up: the real cost items of AI in a business, with worked examples and the levers to bring the bill down.',
        },
        h1: 'How much does AI cost a small business?',
        lead: 'The cost of AI often scares people, yet for most uses in a small business it is counted in euros a month. What costs money is mainly the set-up. Here are the three items to plan for, worked examples and the levers to keep the bill under control.',
        updatedAt: '2026-12-18',
        readingTime: '7 min read',
        keyPoints: [
          'Three items: subscriptions, usage, set-up.',
          'Processing an email with a mid-range model costs less than a cent.',
          'Choosing the model and batch processing cut the bill.',
          'The right calculation compares the total cost with the time actually saved.',
        ],
        sections: [
          {
            title: 'First item: subscriptions',
            paragraphs: [
              'Assistants such as Claude or ChatGPT are used by subscription, per person and per month. Plans for teams cost a few dozen euros per user per month, with terms suited to businesses: data not used for training, central account management.',
              'It is the right starting point for individual use: writing, summarising, analysing a document. It is also what lets you use an [MCP server](page:guideMcp) connected to your tools.',
            ],
          },
          {
            title: 'Second item: usage',
            paragraphs: [
              'Automations (sorting emails, translation, generating documents) call AI through its API, billed by the volume of text processed, counted in tokens: about three quarters of a word. Text read costs less than text written.',
              'In December 2026, a mid-range model such as Claude Sonnet 5.5 costs 2 dollars per million tokens read and 10 dollars per million tokens written; small models cost up to twenty times less. For 1,000 emails a month, each read (about 1,500 tokens) then summarised with a draft reply (about 300 tokens), the bill is about 6 dollars a month.',
              'A web page of about 1,000 words is translated for a few cents. Even at high volume, a small business rarely uses more than a few dozen euros a month.',
            ],
          },
          {
            title: 'Third item: set-up',
            paragraphs: [
              'This is the main item: choosing the tasks to automate, connecting AI to your tools, writing the instructions, planning the safeguards and testing on your real data. It is counted in days of work, not in subscriptions.',
              'To limit the risk, the approach starts with a prototype on a single task, quoted in advance, which measures the real gain and the usage cost before going further. Hosting the automations and following them up come on top.',
            ],
          },
          {
            title: 'Levers to control the bill',
            paragraphs: [
              'Choose the model for the task: a small model to classify or extract, a more powerful one only to write or reason. Batch what is not urgent: providers bill this mode at half price. Reuse the instructions common to every request with caching, which bills them at a fraction of the price.',
              'Finally, cap spending with the provider and check usage every month: an automation stuck in a loop shows up at once.',
            ],
          },
          {
            title: 'The calculation that matters',
            paragraphs: [
              'The cost of AI is compared with the time saved, not with zero. If sorting 1,000 emails takes two minutes each, that is more than 30 hours a month. An automation that saves half of it quickly pays back its set-up, even with a usage of a few dozen euros.',
              'Conversely, a rare task, or one that always needs human judgement, is not necessarily worth automating: the prototype is also there to say so. The [AI and automation](page:ai) service starts there.',
            ],
          },
        ],
      },
      guideWordpress: {
        name: 'Leaving WordPress without losing your rankings',
        summary: 'When to leave, where to go, and how to keep your search engine positions during the migration.',
        meta: {
          title: 'Leaving WordPress without losing your search rankings',
          description:
            'When to leave WordPress, for which tools, and how to migrate content, addresses and rankings without loss: the steps of a successful migration.',
        },
        h1: 'Leaving WordPress without losing your rankings',
        lead: 'Plugins to update every week, security flaws, a site that slows down: many WordPress sites cost more to maintain than they bring in. Here is when it is worth leaving, where to go, and how to migrate without losing your positions in search engines.',
        updatedAt: '2026-12-18',
        readingTime: '6 min read',
        keyPoints: [
          'Leaving makes sense when upkeep costs more than the site brings in.',
          'A modern site without plugins is faster and safer.',
          'Every old address must redirect to the new one.',
          'Staying on WordPress is sometimes the right choice.',
        ],
        sections: [
          {
            title: 'Signs it is time to leave',
            paragraphs: [
              'Dozens of plugins to update, some no longer maintained. A page builder that weighs down every page. Premium licences to renew every year. Security alerts: the vast majority of published WordPress vulnerabilities concern plugins, not the core software.',
              'If your site changes little and administration comes down to a few news items, you are paying to maintain a tool far more complex than your need.',
            ],
          },
          {
            title: 'Where to migrate',
            paragraphs: [
              'For a brochure or editorial site, a static site generated by a modern tool such as Astro is faster, has almost nothing to update and offers almost no grip to attacks. Content is managed through an [MCP server](page:mcpAdmin), by asking AI, or in a bespoke back office.',
              'For a site with accounts, complex forms or business data, a Next.js or Node.js application takes over, with only the features that are used.',
            ],
          },
          {
            title: 'Keeping your rankings',
            paragraphs: [
              'This is the most important point. Before the migration, every address of the site is listed: pages, posts, categories, images, files. Each old address gets a permanent redirect (301) to the new one, and no page that receives traffic disappears without a redirect.',
              'Titles, descriptions, image alternative texts and structured data are carried over as they are or improved. After the switch, Search Console checks that redirects work and that pages are re-indexed: a dip of a few days is normal, a lasting drop points to a missing redirect.',
            ],
          },
          {
            title: 'The steps of a migration',
            paragraphs: [
              'An audit first: content, plugins actually used, forms, traffic per page. Then content is moved by script, without re-entry, to a staging environment where each page is checked. The switch happens on an agreed date, with rollback possible, and redirects are checked in the following days.',
              'The approach is detailed on the [WordPress migration](page:wordpress) page.',
            ],
          },
          {
            title: 'When to stay on WordPress',
            paragraphs: [
              'A complex WooCommerce shop, a team of editors used to the tool, a business plugin with no equivalent: in these cases, a slimmed-down WordPress, with fewer plugins and regular maintenance, is often still the best choice. The audit is also there to say so.',
            ],
          },
        ],
      },
    },
  },
  security: {
    meta: {
      title: 'Security and data: AI, code and hosting',
      description:
        'How your data is protected: choice of AI provider, limited rights for MCP servers, staging, hosting in France and GDPR.',
    },
    eyebrow: 'Security and data',
    h1: 'What AI can see, what it can do, and where your data is.',
    lead: 'Connecting AI to your tools, or letting it change an application, raises legitimate questions. Here are the rules applied on every project, from the data given to models to hosting.',
    sections: [
      {
        title: 'Data given to AI',
        items: [
          {
            title: 'The right provider, the right contract',
            text: 'Models are used through business plans whose contract rules out training on your data. When a constraint requires it, a model hosted in Europe is chosen.',
          },
          {
            title: 'The minimum needed',
            text: 'Each task only receives the information it needs. Personal data is left out or pseudonymised when it is not useful.',
          },
          {
            title: 'Limited retention',
            text: 'Exchanges with AI are only kept as long as needed to follow up and correct the automations.',
          },
        ],
      },
      {
        title: 'What AI is allowed to do',
        items: [
          {
            title: 'Limited rights',
            text: 'An [MCP server](page:guideMcp) exposes a closed list of actions, read-only by default. What is not planned is impossible, even when asked.',
          },
          {
            title: 'Human approval',
            text: 'Actions that commit you (sending, publishing, paying, deleting) wait for approval. AI prepares, a person decides.',
          },
          {
            title: 'A log of every action',
            text: 'Every action is recorded with the request it came from and its author, to understand and correct.',
          },
          {
            title: 'Hidden instructions',
            text: 'An email or a page read by AI can contain malicious instructions: external content never triggers a sensitive action on its own.',
          },
        ],
      },
      {
        title: 'Code and releases',
        items: [
          {
            title: 'The code is yours',
            text: 'The code lives in a repository in your name. Nothing is locked, even if you change provider.',
          },
          {
            title: 'Staging and go / no-go',
            text: 'Every change, whether it comes from a developer or an AI agent, goes through tests and staging before your approval. See [AI-driven changes](page:aiChanges).',
          },
          {
            title: 'Secrets out of reach',
            text: 'Passwords, API keys and server access are never in the code nor reachable by the AI agent.',
          },
          { title: 'Rollback', text: 'Every release can be undone in a few minutes.' },
        ],
      },
      {
        title: 'Hosting and GDPR',
        items: [
          {
            title: 'Hosted in France',
            text: 'Servers in France with a French host, off-site backups, HTTPS and security updates. See [hosting](page:hosting).',
          },
          {
            title: 'A data processing agreement',
            text: 'When Acolad Développement processes personal data for you, its commitments are written in a contract that complies with Article 28 of the GDPR.',
          },
          {
            title: 'Transparency towards your users',
            text: 'An assistant that answers your customers introduces itself as an AI, as the European AI Act requires.',
          },
        ],
      },
    ],
    servicesTitle: 'The services involved',
    faq: [
      {
        question: 'Is my data used to train the models?',
        answer:
          'No: only plans whose contract rules it out are used. This is checked before each project and stated in the proposal.',
      },
      {
        question: 'Can AI be used without data leaving Europe?',
        answer:
          'Yes, with models hosted in the European Union. The choice is made when scoping, with its consequences on quality and cost.',
      },
      {
        question: 'What happens if AI gets it wrong?',
        answer:
          'Actions that commit you are approved by a person and every action is logged: a mistake is visible, understood and corrected. When in doubt, an automation stops and asks rather than acting.',
      },
      {
        question: 'Is professional secrecy compatible with AI?',
        answer:
          'Yes, with the precautions described here. That is the case of [accounting firms](page:accounting), bound by professional secrecy.',
      },
    ],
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
