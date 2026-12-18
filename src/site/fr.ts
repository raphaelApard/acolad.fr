import type { SiteContent } from './types';

const email = 'contact@acolad.fr';

export const fr: SiteContent = {
  lang: 'fr',
  languageName: 'Français',
  siteName: 'Acolad Développement',
  ui: {
    skipLink: 'Aller au contenu',
    mainNav: 'Navigation principale',
    languageSwitch: 'Langue du site',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    homeLink: 'Acolad Développement, accueil',
    technologies: 'Technologies',
    faqTitle: 'Questions fréquentes',
    processEyebrow: 'Déroulé',
    servicePrefix: 'Service',
  },
  nav: {
    services: 'Services',
    sectors: 'Métiers',
    sectorsAll: 'Tous les métiers',
    guides: 'Guides',
    security: 'Sécurité et données',
    work: 'Réalisations',
    about: 'À propos',
    contact: 'Contact',
  },
  projects: {
    ovhcloud: { name: 'Mission OVHcloud', alt: "Capture d'écran du site OVHcloud" },
    docteurConso: { name: 'Docteur Conso', alt: "Capture d'écran de la nouvelle plateforme Docteur Conso" },
    cnrs: { name: 'CNRS Images', alt: "Capture d'écran de la plateforme CNRS Images" },
    obepine: { name: 'Réseau Obépine', alt: "Capture d'écran de la plateforme du réseau Obépine" },
    issy: { name: "Ville d'Issy-les-Moulineaux", alt: "Capture d'écran du site de la ville d'Issy-les-Moulineaux" },
    syndex: { name: 'Syndex', alt: "Capture d'écran du site Syndex" },
    hospital: { name: 'Hôpital Américain de Paris', alt: "Capture d'écran du site de l'Hôpital Américain de Paris" },
    meetToTravel: { name: 'Meet to Travel', alt: "Capture d'écran du réseau social Meet to Travel" },
    parisSaclay: { name: 'Université Paris-Saclay', alt: "Capture d'écran du site de l'Université Paris-Saclay" },
  },
  cta: {
    title: 'Des tâches à automatiser, une application à créer, un site à héberger ?',
    text: 'Décrivez votre besoin en quelques lignes. Vous recevez une première réponse avec les questions utiles pour cadrer la suite.',
    button: 'Parler de votre projet',
  },
  footer: {
    tagline:
      "Société de développement web depuis 2014 : IA et automatisation, applications métier sur mesure, hébergement et maintenance.",
    servicesTitle: 'Services',
    companyTitle: 'Société',
    contactTitle: 'Contact',
    resourcesTitle: 'Ressources',
    location: 'Toulouse et Revel (Haute-Garonne)',
    copyright: 'Acolad Développement SASU',
    note: 'Site statique, sans cookie publicitaire',
  },
  home: {
    meta: {
      title: 'IA, applications sur mesure et hébergement à Toulouse',
      description:
        "Acolad Développement, à Toulouse depuis 2014 : IA et automatisation (workflows, serveur MCP), applications métier sur mesure, hébergement et maintenance.",
    },
    eyebrow: 'Développement web et IA · Toulouse · depuis 2014',
    h1: "Vos outils connectés à l'IA, vos applications sur mesure, hébergées et maintenues.",
    h1Muted: "Vos outils connectés à l'IA,",
    punchlines: {
      pairs: [
        ['L’IA branchée sur vos outils.', 'Workflows, agents, serveur MCP.'],
        ['Des applications sur mesure.', 'Pensées pour votre métier.'],
        ['Hébergées et maintenues.', "Sans changer d'interlocuteur."],
      ],
    },
    lead: "Acolad Développement connecte l'IA aux outils de votre entreprise pour automatiser ce qui peut l'être, développe les applications métier qui vous manquent, puis les héberge et les maintient. Un seul interlocuteur, accessible aux TPE et PME.",
    primaryCta: 'Parler de votre projet',
    secondaryCta: 'Voir les réalisations',
    clientsLabel: 'Ils ont fait confiance à Acolad',
    clientsPrevious: 'Logos précédents',
    clientsNext: 'Logos suivants',
    clients: [
      { id: 'ovhcloud', name: 'OVHcloud' },
      { id: 'cnrs', name: 'CNRS Images' },
      { id: 'hospital', name: 'Hôpital Américain de Paris' },
      { id: 'pantheonSorbonne', name: 'Université Paris 1 Panthéon-Sorbonne' },
      { id: 'eyFabernovel', name: 'EY Fabernovel' },
      { id: 'parisSaclay', name: 'Université Paris-Saclay' },
      { id: 'syndex', name: 'Syndex' },
      { id: 'muzeo', name: 'Muzéo' },
      { id: 'docteurConso', name: 'Docteur Conso' },
      { id: 'axess', name: 'Axess Open Web Services' },
      { id: 'issy', name: "Ville d'Issy-les-Moulineaux" },
      { id: 'humansConnexion', name: "Human's Connexion" },
      { id: 'makinaCorpus', name: 'Makina Corpus' },
    ],
    services: {
      eyebrow: 'Services',
      title: "Trois offres, de l'automatisation à l'hébergement.",
      text: "L'IA pour automatiser, le sur mesure pour ce qui n'existe pas encore, l'hébergement et la maintenance pour que tout tienne dans la durée. Chaque offre peut être prise seule ; ensemble, elles évitent les passages de relais entre prestataires.",
    },
    method: {
      eyebrow: 'Méthode',
      title: "Du besoin à l'exploitation, sans changer d'interlocuteur.",
      steps: [
        {
          title: 'Cadrage',
          text: "Comprendre le besoin, les utilisateurs et l'existant. Un périmètre et un chiffrage clairs avant de commencer.",
        },
        {
          title: 'Développement',
          text: 'Des livraisons courtes et régulières, testées, visibles sur un environnement de recette.',
        },
        {
          title: 'Mise en production',
          text: "Déploiement automatisé, contrôles de performance, de sécurité et d'accessibilité.",
        },
        { title: 'Suivi', text: 'Maintenance, évolutions et hébergement : la même personne après la mise en ligne.' },
      ],
    },
    work: {
      eyebrow: 'Réalisations',
      title: 'Des plateformes en production, pour des acteurs publics et privés.',
      link: 'Toutes les réalisations',
      items: [
        {
          project: 'cnrs',
          meta: '2020 – 2021 · Drupal, PHP, RGAA',
          text: 'Pilotage technique et développement de la plateforme photo et vidéo du CNRS.',
        },
        {
          project: 'issy',
          meta: 'Drupal, TypeScript, RGAA',
          text: "Pilotage technique et développement du site de la ville, selon les critères d'accessibilité RGAA.",
        },
        {
          project: 'hospital',
          meta: 'Drupal',
          text: "Pilotage technique et développement du site public de l'hôpital.",
        },
      ],
    },
    company: {
      eyebrow: 'La société',
      title: 'Une société de développement web, depuis 2014.',
      text: 'Acolad Développement a été créée en 2014 par Raphaël Apard, développeur web depuis vingt ans. Vous échangez directement avec la personne qui conçoit, développe et maintient votre projet.',
      link: 'En savoir plus sur la société',
      facts: [
        { label: 'Depuis', lines: ['2014'] },
        { label: 'Expérience', lines: ["20 ans de développement d'applications web"] },
        { label: 'Certifications', lines: ['Acquia Certified Developer, Opquast'] },
        { label: 'Implantation', lines: ['Toulouse, et à distance partout en France'] },
      ],
    },
  },
  services: {
    apps: {
      number: '02',
      name: 'Applications métier',
      navLabel: 'Applications métier',
      navText: 'Extranets, plateformes de données, back-offices, portails.',
      card: {
        title: 'Applications métier',
        text: 'Des outils web construits autour de vos processus : extranets, plateformes de données, back-offices, portails.',
        points: [
          'Audit, cadrage et choix techniques',
          'TypeScript, React, Next.js, Node.js, PHP',
          'Tests automatisés et intégration continue',
        ],
        link: 'Découvrir le développement sur mesure',
      },
      contactOption: 'Développer une application métier',
      meta: {
        title: "Développement d'applications métier sur mesure à Toulouse",
        description:
          "Conception et développement d'applications web métier sur mesure : extranets, back-offices, plateformes de données. TypeScript, React, Next.js, Node.js, PHP.",
      },
      eyebrow: 'Développement sur mesure',
      h1: 'Des applications métier sur mesure, pensées pour ceux qui les utilisent.',
      lead: "Quand un tableur ou un logiciel standard ne suffit plus, Acolad Développement conçoit l'outil web adapté à votre activité : il reprend vos règles de gestion, se connecte à votre système d'information et évolue avec vous.",
      cta: 'Décrire votre projet',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Audit et cadrage',
          text: "Audit de l'existant (code, sécurité, RGAA, Opquast), ateliers avec les utilisateurs, règles de gestion et périmètre priorisé.",
        },
        { title: 'Architecture', text: "Des choix techniques argumentés, pensés pour la durée de vie de l'application." },
        {
          title: 'Développement front et back',
          text: 'Interfaces React et Next.js, APIs REST ou GraphQL, bases PostgreSQL ou MySQL.',
        },
        {
          title: 'Intégrations et IA',
          text: "Authentification OAuth, APIs tierces, CMS, flux de données, fonctions d'IA (génération, traduction, assistants).",
        },
        {
          title: 'Qualité et livraison',
          text: "Tests unitaires, d'intégration et end-to-end avec Playwright, revue de code, CI/CD.",
        },
        {
          title: 'Accessibilité et performance',
          text: 'Interfaces développées selon les critères RGAA et suivies sur les Core Web Vitals.',
        },
      ],
      subServicesTitle: 'Trois types de projets',
      process: {
        title: 'Un projet découpé en lots que vous pouvez voir et tester.',
        steps: [
          {
            title: 'Audit et cadrage',
            text: "Besoin, utilisateurs, contraintes, état de l'existant. À la sortie : un périmètre, des priorités et un chiffrage.",
          },
          {
            title: 'Maquettes et prototype',
            text: "Les écrans clés validés avec les utilisateurs avant d'écrire le code qui restera.",
          },
          {
            title: 'Développement itératif',
            text: 'Une livraison régulière sur un environnement de recette, testée automatiquement.',
          },
          {
            title: 'Mise en production et suivi',
            text: 'Déploiement, documentation, puis maintenance et hébergement si vous le souhaitez.',
          },
        ],
      },
      showcase: {
        eyebrow: 'Références',
        title: 'Des applications métier en production',
        kind: 'projects',
        items: [
          {
            project: 'docteurConso',
            meta: '2026 · Next.js, React, PostgreSQL',
            text: "Refonte de la plateforme d'indicateurs de durabilité en Next.js et PostgreSQL.",
          },
          {
            project: 'obepine',
            meta: '2020 – 2021 · Drupal, PHP, TypeScript',
            text: 'Plateforme de rapports du réseau national de surveillance des eaux usées : traitements de données automatisés, droits avancés pour les laboratoires partenaires.',
          },
        ],
      },
      faq: [
        {
          question: 'À qui appartient le code ?',
          answer: 'À vous. Le code source est livré dans votre dépôt, avec sa documentation et ses tests.',
        },
        {
          question: 'Pouvez-vous reprendre une application existante ?',
          answer:
            "Oui, c'est l'objet de la [tierce maintenance applicative](page:tma) : audit de reprise, puis correctifs et évolutions.",
        },
        {
          question: 'Pouvez-vous auditer un site ou une application existante ?',
          answer:
            "Oui, avant une refonte, une reprise ou un changement de prestataire : code, sécurité, performance, accessibilité RGAA et bonnes pratiques Opquast, par un certifié Opquast. Rapport priorisé et plan d'action, à partir de 300 € HT pour une demi-journée.",
        },
        {
          question: "Où l'application est-elle hébergée ?",
          answer:
            "Chez vous, chez votre hébergeur, ou dans le cadre de l'[offre d'hébergement](page:hosting) d'Acolad Développement.",
        },
      ],
    },
    tma: {
      name: 'Tierce maintenance applicative',
      navLabel: 'TMA',
      navText: "Reprise et maintenance d'applications existantes.",
      card: {
        title: 'Tierce maintenance applicative',
        text: "Reprise et maintenance d'applications existantes, y compris celles développées par un autre prestataire.",
        points: [
          'Audit de reprise et documentation',
          'Correctifs et évolutions fonctionnelles',
          'Mises à jour de sécurité et montées de version',
        ],
        link: 'Découvrir la TMA',
      },
      contactOption: "Reprendre la maintenance d'une application (TMA)",
      meta: {
        title: 'TMA : tierce maintenance applicative web à Toulouse',
        description:
          "Reprise et maintenance d'applications web : audit de reprise, correctifs, évolutions, mises à jour de sécurité. PHP, Node.js, React, Next.js, Angular.",
      },
      eyebrow: 'Tierce maintenance applicative',
      h1: 'TMA : votre application web reprise, maintenue et remise sur de bons rails.',
      lead: "Votre prestataire a arrêté, votre développeur est parti ou l'équipe interne n'a plus le temps ? Acolad Développement reprend la maintenance de votre application web : corriger, sécuriser, faire évoluer, sans tout réécrire.",
      cta: 'Demander un audit de reprise',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Audit de reprise',
          text: "État du code, des dépendances, de la sécurité et de l'hébergement. Un rapport et un plan d'action priorisé.",
        },
        {
          title: 'Maintenance corrective',
          text: 'Diagnostic et correction des anomalies, avec un test automatisé qui empêche leur retour.',
        },
        { title: 'Maintenance évolutive', text: "Nouvelles fonctionnalités et adaptations, chiffrées avant d'être lancées." },
        {
          title: 'Maintenance préventive',
          text: 'Mises à jour de sécurité, montées de version des frameworks et des dépendances.',
        },
        {
          title: 'Refactoring et tests',
          text: "Remise à niveau progressive du code, tests ajoutés d'abord sur les parties critiques.",
        },
        {
          title: 'Suivi transparent',
          text: 'Des tickets suivis, un point régulier et un compte rendu de ce qui a été fait.',
        },
      ],
      process: {
        title: 'Une reprise en quatre temps, sans interruption de service.',
        steps: [
          { title: 'Audit', text: "Lecture du code et de l'infrastructure, identification des risques, plan d'action." },
          {
            title: 'Transfert',
            text: "Récupération du code, des accès et des environnements. Mise en place d'une recette.",
          },
          { title: 'Stabilisation', text: 'Correctifs urgents, mises à jour de sécurité, premiers tests automatisés.' },
          {
            title: 'Rythme de croisière',
            text: 'Maintenance continue et évolutions planifiées, au rythme de votre activité.',
          },
        ],
      },
      faq: [
        {
          question: 'Reprenez-vous une application développée par un autre ?',
          answer:
            "Oui, c'est le principe de la TMA. L'audit de reprise sert à savoir précisément dans quoi on s'engage, des deux côtés.",
        },
        {
          question: 'Faut-il tout réécrire ?',
          answer:
            'Rarement. La remise à niveau se fait par étapes, en commençant par ce qui présente un risque : sécurité, versions obsolètes, parties sans tests.',
        },
        {
          question: 'Et en cas de changement de prestataire ?',
          answer: "Le code, la documentation et les accès restent les vôtres. Rien n'est verrouillé.",
        },
      ],
    },
    migration: {
      name: 'Migration',
      navLabel: 'Migration',
      navText: 'Drupal, WordPress ou SaaS vers des outils modernes.',
      card: {
        title: 'Migration',
        text: "Votre site Drupal ou WordPress, ou un logiciel payant, migré vers des outils modernes : administrés en langage naturel via MCP, avec un back-office sur mesure quand il le faut.",
        points: [
          'Drupal et WordPress vers des outils modernes',
          'Administration via MCP, back-office sur demande',
          "Logiciels SaaS remplacés par du sur mesure",
        ],
        link: 'Découvrir la migration',
      },
      contactOption: 'Migrer un site ou un outil existant',
      meta: {
        title: 'Migration Drupal, WordPress et SaaS vers des outils modernes',
        description:
          'Migration de sites Drupal et WordPress et de logiciels SaaS vers des outils modernes : administration via MCP, back-office sur mesure, contenus et SEO repris.',
      },
      eyebrow: 'Migration',
      h1: 'Migrer vers des outils modernes, que vous administrez en langage naturel.',
      lead: "Un CMS lourd à maintenir, des extensions à mettre à jour sans fin, un abonnement qui augmente chaque année : Acolad Développement migre vos contenus et vos données vers des outils modernes, rapides et sobres. Vous les administrez en demandant à l'IA via un serveur MCP, et un back-office sur mesure s'ajoute quand une interface est plus pratique.",
      cta: 'Étudier votre migration',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Des outils modernes',
          text: 'Sites statiques ou applications Astro, Next.js et Node.js : plus rapides, plus sûrs, avec beaucoup moins de pièces à mettre à jour.',
        },
        {
          title: 'Administration via MCP',
          text: "Modifier une page, publier une actualité ou corriger un tarif en le demandant à Claude ou à un autre assistant : un serveur MCP donne à l'IA un accès limité à vos contenus.",
        },
        {
          title: 'Back-office sur demande',
          text: "Quand une interface est plus pratique, un back-office est développé pour vos usages précis, sans les menus inutiles d'un outil généraliste.",
        },
        {
          title: 'Reprise des contenus et des données',
          text: 'Pages, médias, comptes et historiques extraits, nettoyés et importés par script, vérifiables avant la bascule.',
        },
        {
          title: 'Référencement préservé',
          text: 'Chaque ancienne adresse redirigée vers la nouvelle, métadonnées et données structurées reprises.',
        },
        {
          title: 'Un coût réduit',
          text: "Le développement assisté par l'IA rend le sur mesure abordable : moins d'abonnements, moins de maintenance, et un code qui vous appartient.",
        },
      ],
      subServicesTitle: 'Trois points de départ',
      process: {
        title: 'Une migration préparée et vérifiée avant la bascule.',
        steps: [
          {
            title: "Audit de l'existant",
            text: 'Contenus, fonctionnalités réellement utilisées, intégrations et coût actuel : abonnements, licences, maintenance.',
          },
          {
            title: 'Cible et chiffrage',
            text: "Les outils, le mode d'administration (MCP, back-office ou les deux) et un chiffrage comparé à ce que vous payez aujourd'hui.",
          },
          {
            title: 'Migration en recette',
            text: 'Contenus et données importés par script, vérifiés page à page, redirections prêtes.',
          },
          {
            title: 'Bascule et suivi',
            text: 'Mise en ligne à une date convenue, avec retour arrière possible, puis maintenance et hébergement si vous le souhaitez.',
          },
        ],
      },
      faq: [
        {
          question: "Qu'est-ce que l'administration via MCP ?",
          answer:
            "Un serveur MCP (Model Context Protocol) permet à un assistant d'IA comme Claude d'agir sur votre site : créer une page, modifier un texte, ajouter une image. Il définit précisément ce que l'IA a le droit de faire, et chaque modification reste relue avant publication. Voir l'[administration de site via MCP](page:mcpAdmin).",
        },
        {
          question: "Peut-on garder une interface d'administration classique ?",
          answer:
            "Oui. Un back-office sur mesure est développé pour les tâches que vous faites souvent, avec uniquement les champs et les écrans utiles. Il peut cohabiter avec l'administration via MCP.",
        },
        {
          question: 'Que deviennent les adresses et le référencement ?',
          answer:
            "Chaque ancienne adresse est redirigée de façon permanente vers la nouvelle, et les titres, descriptions et données structurées sont repris. La liste des redirections est vérifiée après la mise en ligne.",
        },
        {
          question: 'Combien coûte une migration ?',
          answer:
            "Cela dépend du volume de contenus et des fonctionnalités à reprendre. L'audit donne un chiffrage, comparé à ce que coûte l'existant sur plusieurs années : licences, abonnements, maintenance et hébergement.",
        },
      ],
    },
    drupal: {
      name: 'Migration Drupal',
      navLabel: 'Drupal',
      navText: 'De Drupal 7 à 10, vers des outils modernes ou Drupal 11.',
      card: {
        title: 'Migration Drupal',
        text: "Votre site Drupal migré vers des outils modernes, ou porté vers Drupal 11 quand c'est le bon choix, par un développeur certifié Acquia.",
        points: [
          'Drupal 7 à 10 vers des outils modernes',
          'Montée de version vers Drupal 11',
          'Maintenance pendant la transition',
        ],
        link: 'Découvrir la migration Drupal',
      },
      contactOption: 'Migrer ou maintenir un site Drupal',
      meta: {
        title: 'Migration Drupal : vers des outils modernes ou Drupal 11',
        description:
          'Migration de sites Drupal 7 à 10 par un développeur certifié Acquia : vers des outils modernes administrés via MCP, ou vers Drupal 11.',
      },
      eyebrow: 'Drupal',
      h1: 'Migration Drupal : vers des outils modernes, ou vers Drupal 11.',
      lead: "Drupal accompagne Acolad Développement depuis sa création. Quand votre version arrive en fin de vie, deux voies s'ouvrent : la montée vers Drupal 11, ou la migration vers des outils plus légers, administrés via MCP et un back-office sur mesure. L'audit compare les deux, et la maintenance garde le site sûr pendant la transition.",
      cta: 'Faire auditer votre site Drupal',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Vers des outils modernes',
          text: "Un site statique ou une application Astro ou Next.js à la place de Drupal : plus rapide, plus sobre, sans modules à mettre à jour.",
        },
        {
          title: 'Ou vers Drupal 11',
          text: 'De Drupal 7, 8, 9 ou 10 vers Drupal 11 : contenus, modules spécifiques et thème, quand Drupal reste le bon outil.',
        },
        {
          title: 'Reprise des contenus',
          text: 'Types de contenus, taxonomies, médias, utilisateurs et traductions repris par script, sans ressaisie.',
        },
        {
          title: 'Administration via MCP',
          text: "Vos contenus modifiés en le demandant à l'IA, ou dans un back-office conçu pour vos rédacteurs.",
        },
        {
          title: 'Maintenance pendant la transition',
          text: 'Correctifs de sécurité du cœur et des modules appliqués jusqu’à la bascule.',
        },
        {
          title: 'Drupal headless',
          text: 'Garder Drupal comme source de contenus et le servir via JSON:API à un site React, Next.js ou Astro.',
        },
      ],
      versions: {
        eyebrow: 'Versions de Drupal',
        title: 'Où en est votre version de Drupal ?',
        text: 'Une version en fin de vie ne reçoit plus de correctifs de sécurité. Repérez la vôtre.',
        status: {
          ended: '**Fin de vie** depuis {date}',
          endingSoon: '**Fin de vie proche** : {date}',
          supported: "**Supportée** jusqu'à {date}",
          current: '**Supportée**, fin de vie pas encore annoncée',
          upcoming: '**À venir** : sortie prévue {date}',
        },
        dates: { day: 'le {date}', week: 'la semaine du {date}', earlyMonth: 'début {date}' },
        source:
          'Source : [calendrier officiel de drupal.org](https://www.drupal.org/about/core/policies/core-release-cycles/schedule), consulté {date}.',
      },
      process: {
        title: 'Deux voies chiffrées côte à côte, avant de choisir.',
        steps: [
          {
            title: 'Audit du site',
            text: 'Versions, modules, code spécifique, contenus et usages réels. Un état des lieux et des priorités.',
          },
          {
            title: 'Choix de la voie',
            text: 'Drupal 11 ou outils modernes : les deux options chiffrées, avec leur coût de maintenance sur plusieurs années.',
          },
          {
            title: 'Migration en recette',
            text: 'Contenus repris par script, vérifiés page à page, redirections prêtes. Le site actuel reste maintenu.',
          },
          { title: 'Bascule et suivi', text: 'Mise en ligne à une date convenue, puis maintenance et évolutions.' },
        ],
      },
      showcase: {
        eyebrow: 'Références',
        title: 'Des sites Drupal pour des institutions exigeantes',
        kind: 'projects',
        items: [
          {
            project: 'cnrs',
            text: 'Migration du catalogue de médias, rôles et droits sur mesure, thème conforme RGAA.',
          },
          {
            project: 'issy',
            text: 'Pilotage technique et développement du site de la ville, intégration selon les critères RGAA.',
          },
          {
            project: 'syndex',
            text: "Site Drupal 8 en six langues d'un cabinet au service des représentants des salariés.",
          },
        ],
      },
      faq: [
        {
          question: 'Faut-il quitter Drupal ?',
          answer:
            "Pas forcément. Pour un site avec de nombreux contributeurs, des workflows éditoriaux et des droits fins, Drupal 11 reste un très bon choix. Pour un site plus simple, des outils modernes coûtent moins cher à maintenir et à héberger. L'audit chiffre les deux.",
        },
        {
          question: 'Votre site est en Drupal 7, 8 ou 9 : que faire ?',
          answer:
            "Ces versions ne sont plus maintenues par la communauté : Drupal 8 depuis 2021, Drupal 9 depuis 2023, Drupal 7 depuis janvier 2025. Depuis Drupal 8 ou 9, le passage à Drupal 11 est une montée de version ; depuis Drupal 7, c'est une migration, vers Drupal 11 ou vers d'autres outils.",
        },
        {
          question: 'Votre site est en Drupal 10 : que faire ?',
          answer:
            "Drupal 10 n'est plus maintenu depuis le 9 décembre 2026. Le passage à Drupal 11 est une montée de version, sans migration : remplacement du code déprécié, mise à jour des modules et du thème. C'est aussi le bon moment pour se demander si Drupal reste l'outil adapté.",
        },
        {
          question: 'Un site développé par un autre prestataire peut-il être repris ?',
          answer:
            "Oui. La plupart des sites repris ont été créés par une agence ou une équipe interne. L'audit initial sert à en prendre connaissance.",
        },
      ],
    },
    wordpress: {
      name: 'Migration WordPress',
      navLabel: 'WordPress',
      navText: 'Sortir des extensions et des failles à répétition.',
      card: {
        title: 'Migration WordPress',
        text: "Votre site WordPress migré vers des outils modernes : plus d'extensions à surveiller, un site plus rapide, administré via MCP ou dans un back-office sur mesure.",
        points: [
          'Contenus, médias et référencement repris',
          'Fin des extensions et des constructeurs de pages',
          'Administration via MCP, back-office sur demande',
        ],
        link: 'Découvrir la migration WordPress',
      },
      contactOption: 'Migrer un site WordPress',
      meta: {
        title: 'Migration WordPress vers des outils modernes',
        description:
          'Migration de sites WordPress vers des outils modernes : contenus et SEO repris, plus d’extensions à mettre à jour, administration via MCP ou back-office.',
      },
      eyebrow: 'WordPress',
      h1: 'Migration WordPress : un site plus rapide et plus sûr, sans extensions à surveiller.',
      lead: "Extensions à mettre à jour chaque semaine, constructeur de pages qui alourdit le site, failles de sécurité, licences premium à renouveler : Acolad Développement migre votre site WordPress vers des outils modernes. Les contenus et le référencement sont repris, et vous administrez le site en langage naturel via MCP, ou dans un back-office conçu pour vos usages.",
      cta: 'Faire auditer votre site WordPress',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Reprise des contenus',
          text: 'Articles, pages, médias, catégories et champs personnalisés repris par script depuis la base ou l’API REST.',
        },
        {
          title: 'Fin des extensions',
          text: 'Formulaires, cache, SEO, sécurité : remplacés par du code maîtrisé, sans dizaines de mises à jour à suivre.',
        },
        {
          title: 'Performance',
          text: 'Des pages légères, générées à l’avance, suivies sur les Core Web Vitals.',
        },
        {
          title: 'Administration via MCP',
          text: "Publier un article ou modifier une page en le demandant à l'IA, depuis Claude ou un autre assistant.",
        },
        {
          title: 'Back-office sur demande',
          text: "Une interface simple pour les tâches fréquentes de vos rédacteurs, sans le tableau de bord chargé de WordPress.",
        },
        {
          title: 'Référencement préservé',
          text: 'Adresses redirigées, titres et descriptions repris depuis votre extension SEO, sitemap regénéré.',
        },
      ],
      process: {
        title: 'Votre site actuel reste en ligne jusqu’à la bascule.',
        steps: [
          {
            title: 'Audit du site',
            text: 'Extensions, thème, constructeur de pages, contenus, formulaires et trafic. Ce qui sert vraiment, et ce qui peut disparaître.',
          },
          {
            title: 'Cible et chiffrage',
            text: "Les outils, le mode d'administration et un chiffrage comparé au coût actuel : licences, maintenance, hébergement.",
          },
          {
            title: 'Migration en recette',
            text: 'Contenus importés par script, vérifiés page à page, redirections prêtes.',
          },
          { title: 'Bascule et suivi', text: 'Mise en ligne à une date convenue, puis maintenance et évolutions si vous le souhaitez.' },
        ],
      },
      faq: [
        {
          question: 'Les rédacteurs devront-ils changer leurs habitudes ?',
          answer:
            "Un peu, et souvent pour plus simple : demander une modification à l'IA en une phrase, ou utiliser un back-office qui ne montre que ce dont ils ont besoin. Une prise en main est prévue à la mise en ligne.",
        },
        {
          question: 'Que devient le référencement ?',
          answer:
            "Chaque adresse existante est redirigée vers la nouvelle, et les titres, descriptions et images de partage sont repris. Un site plus rapide est en général mieux classé.",
        },
        {
          question: 'Et une boutique WooCommerce ?',
          answer:
            "Elle se traite au cas par cas : selon le catalogue et les paiements, elle migre vers une solution e-commerce adaptée ou vers une [application sur mesure](page:apps). L'audit le précise.",
        },
        {
          question: 'Peut-on rester sur WordPress ?',
          answer:
            "Oui, si c'est le bon outil pour vous. La [tierce maintenance applicative](page:tma) prend alors en charge les mises à jour et la sécurité du site.",
        },
      ],
    },
    replacement: {
      name: "Remplacement d'outils existants",
      navLabel: "Remplacement d'outils",
      navText: 'Vos abonnements SaaS remplacés par du sur mesure.',
      card: {
        title: "Remplacement d'outils",
        text: "Un logiciel SaaS payant, un outil sous licence ou un tableur devenu critique, remplacé par un outil sur mesure qui vous appartient, moins cher grâce au développement assisté par l'IA.",
        points: [
          'Étude de coût : abonnement contre sur mesure',
          'Reprise des données et des historiques',
          'Pas de licence par utilisateur',
        ],
        link: "Découvrir le remplacement d'outils",
      },
      contactOption: 'Remplacer un logiciel payant ou un SaaS',
      meta: {
        title: 'Remplacer un logiciel SaaS par un outil sur mesure',
        description:
          "Remplacement de logiciels SaaS et d'outils sous licence par des outils sur mesure : moins chers grâce à l'IA, sans licence par utilisateur, données chez vous.",
      },
      eyebrow: "Remplacement d'outils",
      h1: 'Remplacez vos abonnements par des outils qui vous appartiennent.',
      lead: "Un CRM, un outil de planning ou de devis dont vous n'utilisez qu'une partie, facturé par utilisateur et plus cher chaque année : avec le développement assisté par l'IA, un outil sur mesure limité à ce dont vous avez besoin coûte bien moins cher qu'avant. Acolad Développement le conçoit, reprend vos données et le connecte à vos autres outils.",
      cta: 'Étudier un remplacement',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Étude de coût',
          text: "L'abonnement sur plusieurs années comparé au développement, à l'hébergement et à la maintenance. Si le SaaS reste le meilleur choix, l'étude le dit.",
        },
        {
          title: 'Juste ce qu’il faut',
          text: 'Les fonctions que vous utilisez vraiment, adaptées à vos règles de gestion, sans les menus que personne n’ouvre.',
        },
        {
          title: 'Reprise des données',
          text: 'Clients, dossiers, historiques et documents récupérés par export ou par API, vérifiés avant la bascule.',
        },
        {
          title: 'Connecté à vos outils',
          text: 'Messagerie, comptabilité, agenda, site web : par API, et par un serveur MCP pour piloter l’outil depuis un assistant d’IA.',
        },
        {
          title: 'Pas de licence par utilisateur',
          text: "Un coût d'hébergement et de maintenance fixe, quel que soit le nombre de personnes qui s'en servent.",
        },
        {
          title: 'Vos données chez vous',
          text: 'Hébergé en France, code source livré dans votre dépôt : plus de dépendance à un éditeur.',
        },
      ],
      process: {
        title: 'Un remplacement progressif, sans coupure pour vos équipes.',
        steps: [
          {
            title: 'Inventaire',
            text: 'Les outils payants, leur coût réel et ce que vos équipes en font au quotidien.',
          },
          {
            title: 'Étude comparative',
            text: 'Coût du sur mesure face aux abonnements, sur plusieurs années, et choix des outils à remplacer en premier.',
          },
          {
            title: 'Développement par lots',
            text: 'Les écrans essentiels d’abord, testés par les utilisateurs sur un environnement de recette.',
          },
          {
            title: 'Bascule',
            text: "Les deux outils en parallèle le temps de valider, données reprises, puis résiliation de l'abonnement.",
          },
        ],
      },
      showcase: {
        eyebrow: "Exemples d'usage",
        title: 'Des outils souvent remplacés par du sur mesure',
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: 'Suivi commercial et CRM',
            text: 'Contacts, relances et opportunités dans un outil simple, relié à la messagerie, sans abonnement par commercial.',
          },
          {
            title: 'Planning et réservations',
            text: 'Agenda des équipes, des salles ou du matériel, avec les règles propres à votre activité.',
          },
          {
            title: "Devis, bons d'intervention et suivi",
            text: 'Des documents générés à partir de vos données, préparés par l’IA et validés en un clic.',
          },
        ],
      },
      faq: [
        {
          question: 'Un outil sur mesure revient-il vraiment moins cher ?',
          answer:
            "Pas toujours, et l'étude le dit. Il devient rentable quand l'abonnement est facturé par utilisateur, que seule une partie des fonctions sert, ou que l'outil oblige à des contournements. Le développement assisté par l'IA a fortement réduit le coût d'un outil ciblé.",
        },
        {
          question: 'Que deviennent les données ?',
          answer:
            'Elles sont exportées de l’outil actuel, vérifiées et importées dans le nouvel outil, hébergé en France. Elles restent les vôtres, sans format propriétaire.',
        },
        {
          question: "Et si l'outil doit évoluer ?",
          answer:
            "Il évolue avec vous : nouvelles fonctions chiffrées avant d'être lancées, dans le cadre de la [tierce maintenance applicative](page:tma) si vous le souhaitez.",
        },
        {
          question: 'Peut-on garder certains logiciels SaaS ?',
          answer:
            "Oui. Le nouvel outil se connecte à ceux qui vous conviennent par leur API, et l'[IA et l'automatisation](page:ai) peuvent faire le lien entre eux.",
        },
      ],
    },
    hosting: {
      number: '03',
      name: 'Hébergement et maintenance',
      navLabel: 'Hébergement et maintenance',
      navText: 'Exploité et maintenu par celui qui connaît le code.',
      card: {
        title: 'Hébergement et maintenance',
        text: "Vos sites et applications hébergés, mis à jour et maintenus par celui qui les connaît : pas de renvoi de balle en cas d'incident.",
        points: [
          'Hébergé en France, sauvegardé, supervisé',
          'Mises à jour de sécurité et montées de version',
          'Reprise d’applications existantes et migrations',
        ],
        link: "Découvrir l'hébergement et la maintenance",
      },
      contactOption: 'Héberger un site ou une application',
      meta: {
        title: "Hébergement et maintenance de sites et d'applications web",
        description:
          "Hébergement en France et maintenance de sites et d'applications web : mise en production, sauvegardes, supervision, mises à jour de sécurité, TMA, migration.",
      },
      eyebrow: 'Hébergement et maintenance',
      h1: 'Hébergé et maintenu par celui qui connaît votre code.',
      lead: "Acolad Développement héberge, met à jour et maintient les sites et applications qu'elle développe ou reprend. En cas d'incident, il n'y a pas à chercher si le problème vient du code ou du serveur : c'est le même interlocuteur.",
      cta: 'Demander une proposition',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Mise en production',
          text: 'Déploiement automatisé depuis votre dépôt, avec un environnement de recette et un de production.',
        },
        {
          title: 'Sauvegardes et HTTPS',
          text: 'Fichiers et bases de données sauvegardés hors site, restauration testée, certificats renouvelés automatiquement.',
        },
        { title: 'Supervision', text: "Surveillance de la disponibilité et alertes en cas d'incident." },
        {
          title: 'Mises à jour de sécurité',
          text: 'Système, PHP, Node.js et base de données côté serveur ; framework, CMS et dépendances côté application.',
        },
        {
          title: 'Maintenance corrective et évolutive',
          text: "Anomalies corrigées avec un test qui empêche leur retour, évolutions chiffrées avant d'être lancées.",
        },
        {
          title: 'Performance',
          text: 'Cache, compression et configuration Apache ou Nginx adaptées à votre application.',
        },
      ],
      subServicesTitle: 'Mise en production, maintenance et migration',
      process: {
        title: 'Une migration préparée, une bascule planifiée.',
        steps: [
          {
            title: "Analyse de l'existant",
            text: "Trafic, technologies, volumétrie, contraintes : de quoi dimensionner l'hébergement.",
          },
          {
            title: 'Préparation',
            text: 'Environnements, déploiement automatisé, sauvegardes et supervision en place avant la bascule.',
          },
          {
            title: 'Bascule',
            text: 'Migration à une date convenue, à un moment de faible trafic, avec retour arrière possible.',
          },
          { title: 'Exploitation', text: 'Surveillance, mises à jour et interventions, avec un compte rendu régulier.' },
        ],
      },
      showcase: {
        eyebrow: 'Formules',
        title: 'Quatre formules, selon ce que vous hébergez',
        kind: 'plans',
        items: [
          {
            title: 'Site vitrine',
            text: 'Pour un site de présentation.',
            prefix: 'à partir de',
            price: '9',
            unit: '€ HT / mois',
            points: ['Hébergé en France', 'Sauvegarde quotidienne hors site', 'Certificat SSL inclus'],
          },
          {
            title: 'Drupal',
            text: 'Pour un site Drupal institutionnel ou éditorial, avec sa base de données.',
            prefix: 'à partir de',
            price: '29',
            unit: '€ HT / mois',
            points: ['Hébergé en France', 'Sauvegarde quotidienne hors site', 'Certificat SSL inclus', 'Supervision'],
          },
          {
            title: 'Application métier',
            text: 'Pour une application avec base de données et déploiement automatisé.',
            prefix: 'à partir de',
            price: '29',
            unit: '€ HT / mois',
            points: ['Hébergé en France', 'Sauvegarde quotidienne hors site', 'Certificat SSL inclus', 'Supervision'],
          },
          {
            title: 'Sur mesure',
            text: 'Pour un trafic élevé, plusieurs sites ou des contraintes particulières.',
            price: 'Sur devis',
            points: [
              'Hébergé en France',
              'Sauvegarde quotidienne hors site',
              'Certificat SSL inclus',
              'Supervision',
              'Architecture dimensionnée après analyse',
            ],
          },
        ],
      },
      faq: [
        {
          question: 'Où sont hébergées les données ?',
          answer: "Sur des serveurs situés en France, chez un hébergeur français. Aucune donnée ne quitte l'Union européenne.",
        },
        {
          question: 'Peut-on migrer un site déjà en ligne ?',
          answer: 'Oui. Le site est installé et vérifié sur le nouvel hébergement avant la bascule du nom de domaine.',
        },
        {
          question: 'Que se passe-t-il en cas de panne ?',
          answer: 'Une alerte est remontée automatiquement, pour une intervention rapide.',
        },
        {
          question: "L'hébergement impose-t-il la maintenance ?",
          answer:
            "Non, chacun peut être pris seul. Mais un site hébergé sans mises à jour applicatives finit par poser un problème de sécurité : la [TMA](page:tma) s'en charge, et la [migration](page:migration) vers des outils modernes réduit ce travail.",
        },
      ],
    },
    ai: {
      number: '01',
      name: 'IA et automatisation',
      navLabel: 'IA et automatisation',
      navText: "L'IA branchée sur vos outils, pour automatiser ce qui peut l'être.",
      card: {
        title: 'IA et automatisation',
        text: "L'IA connectée aux outils de votre entreprise, pour automatiser les tâches répétitives et retrouver l'information plus vite.",
        points: ['Workflows et agents automatisés', 'Serveur MCP connecté à vos outils', 'Assistants sur vos données'],
        link: "Découvrir l'IA et l'automatisation",
      },
      contactOption: "Automatiser des tâches avec l'IA",
      meta: {
        title: 'IA et automatisation : workflows, agents, serveur MCP',
        description:
          "Automatisation par l'IA pour TPE et PME : workflows, agents et serveur MCP qui connecte l'IA à vos outils (CRM, ERP, documents, messagerie).",
      },
      eyebrow: 'IA et automatisation',
      h1: "L'IA branchée sur vos outils, pour automatiser ce qui vous fait perdre du temps.",
      lead: "Saisies en double, relances, tri des demandes, comptes rendus : Acolad Développement connecte l'IA aux outils que votre entreprise utilise déjà, par des workflows et un serveur MCP, avec des garde-fous et un coût maîtrisé. Une démarche accessible aux TPE et PME.",
      cta: "Étudier un cas d'usage",
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Workflows automatisés',
          text: "Des enchaînements déclenchés par un e-mail, un formulaire ou une date : l'IA lit, classe, résume et transmet au bon outil.",
        },
        {
          title: 'Serveur MCP sur mesure',
          text: "Un serveur MCP (Model Context Protocol) qui donne à l'IA un accès contrôlé à vos outils : CRM, ERP, documents, messagerie, tickets.",
        },
        {
          title: 'Agents multi-étapes',
          text: 'Des tâches en plusieurs étapes menées de bout en bout, avec une validation humaine aux moments qui comptent.',
        },
        {
          title: 'Assistants sur vos données',
          text: 'Un assistant qui répond à partir de vos documents et de vos bases, et qui cite ses sources.',
        },
        {
          title: 'IA dans vos applications',
          text: 'Génération, traduction, résumé ou classement ajoutés à une application métier ou à un CMS déjà en production.',
        },
        {
          title: 'Garde-fous',
          text: 'Droits limités, journalisation, protection des données personnelles, suivi et plafonnement des coûts.',
        },
      ],
      subServicesTitle: 'Trois usages prêts à brancher',
      process: {
        title: 'Un prototype sur vos outils avant tout engagement.',
        steps: [
          { title: "Cas d'usage", text: "Repérer les tâches où l'automatisation fait gagner du temps, et écarter le reste." },
          {
            title: 'Prototype',
            text: "Un essai branché sur vos vrais outils et vos vraies données, pour juger la qualité et estimer le coût à l'usage.",
          },
          {
            title: 'Mise en service',
            text: "Workflows, serveur MCP ou intégration déployés et testés, avec une solution de repli en cas d'erreur.",
          },
          { title: 'Suivi', text: 'Évaluation régulière des résultats, ajustement des consignes, des modèles et des droits.' },
        ],
      },
      showcase: {
        eyebrow: "Exemples d'usage",
        title: "Trois endroits où l'automatisation fait gagner du temps",
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: 'Les demandes entrantes',
            text: 'E-mails et formulaires lus, classés et résumés, puis transmis au bon outil ou à la bonne personne, avec un brouillon de réponse.',
          },
          {
            title: 'Les outils connectés par MCP',
            text: "Interroger le CRM, l'ERP ou les documents partagés en langage naturel, depuis Claude ou un autre assistant, sans copier-coller d'un outil à l'autre.",
          },
          {
            title: 'Les documents et rapports',
            text: 'Comptes rendus, synthèses et rapports préparés à partir de vos données, prêts à relire et à envoyer.',
          },
        ],
      },
      faq: [
        {
          question: "Qu'est-ce qu'un serveur MCP ?",
          answer:
            "Le Model Context Protocol est un standard ouvert qui permet à un assistant d'IA d'utiliser vos outils : lire une fiche client, créer un ticket, chercher un document. Le serveur MCP définit précisément ce que l'IA a le droit de faire, et rien de plus.",
        },
        {
          question: 'Quels outils peut-on connecter ?',
          answer:
            "Tout outil qui expose une API ou une base de données : CRM, ERP, GED, messagerie, outil de tickets, [application métier](page:apps). Le prototype commence par celui qui fait gagner le plus de temps.",
        },
        {
          question: 'Les données servent-elles à entraîner les modèles ?',
          answer:
            "Cela dépend du fournisseur et du contrat. Le modèle et son hébergement sont choisis avec cette contrainte, et les données personnelles sont écartées ou anonymisées quand c'est nécessaire. Voir la page [sécurité et données](page:security).",
        },
        {
          question: "Combien coûte l'IA à l'usage ?",
          answer:
            "Le coût dépend du volume de requêtes et du modèle. Il est estimé pendant le prototype, puis suivi et plafonné en production. Des ordres de grandeur sont donnés dans le guide [combien coûte l'IA pour une PME](page:guideAiCost).",
        },
      ],
    },
    translation: {
      name: "Traduction de site par l'IA",
      navLabel: 'Traduction par IA',
      navText: "Votre site traduit par l'IA, tenu à jour à chaque modification.",
      card: {
        title: "Traduction de site par l'IA",
        text: "Le contenu de votre site traduit par l'IA dans les langues de vos clients, avec votre vocabulaire, et retraduit à chaque modification.",
        points: ['Pages, actualités, menus et métadonnées', 'Glossaire et ton de votre marque', 'Relecture avant publication'],
        link: "Découvrir la traduction par l'IA",
      },
      contactOption: "Traduire un site avec l'IA",
      meta: {
        title: 'Traduction de site web par IA, relue et tenue à jour',
        description:
          'Traduction par IA du contenu de votre site : pages, actualités, SEO multilingue, glossaire de marque, relecture et mise à jour à chaque modification.',
      },
      eyebrow: 'Traduction par IA',
      h1: "Votre site dans la langue de vos clients, traduit par l'IA et tenu à jour.",
      lead: "Une traduction classique coûte cher et vieillit dès que le texte d'origine change. Acolad Développement branche l'IA sur votre site : chaque page, actualité ou fiche est traduite avec votre vocabulaire, relue si vous le souhaitez, puis retraduite automatiquement à chaque modification.",
      cta: 'Traduire votre site',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Tout le contenu',
          text: 'Pages, actualités, fiches produits, menus, formulaires, textes alternatifs des images, titres et descriptions pour les moteurs de recherche.',
        },
        {
          title: 'Votre vocabulaire',
          text: 'Un glossaire des termes de votre métier, les mots à ne jamais traduire et le ton de votre marque, appliqués à chaque traduction.',
        },
        {
          title: 'Tenu à jour',
          text: "Quand un texte change dans la langue d'origine, sa traduction est refaite et signalée à relire : plus de versions qui divergent.",
        },
        {
          title: 'Relecture',
          text: 'Publication directe pour les contenus courants, relecture par vous ou par un traducteur de votre choix pour les pages qui engagent.',
        },
        {
          title: 'Référencement multilingue',
          text: 'Une adresse par langue, balises hreflang, plan du site et métadonnées traduites, pour être trouvé dans chaque pays.',
        },
        {
          title: 'Sur votre outil actuel',
          text: 'Drupal, WordPress, site statique ou application métier : la traduction se branche sur ce qui existe, sans refonte.',
        },
      ],
      process: {
        title: 'Une langue essayée sur vos pages avant de traduire tout le site.',
        steps: [
          { title: 'Inventaire', text: 'Contenus à traduire, langues visées, volume et fréquence des mises à jour.' },
          {
            title: 'Essai',
            text: 'Une sélection de pages traduites avec votre glossaire, pour juger la qualité et estimer le coût.',
          },
          {
            title: 'Mise en place',
            text: 'Traduction branchée sur votre site, circuit de relecture, adresses et balises par langue.',
          },
          { title: 'Suivi', text: 'Glossaire enrichi au fil des corrections, coût suivi et plafonné.' },
        ],
      },
      showcase: {
        eyebrow: 'Références',
        title: 'Des sites multilingues en production',
        kind: 'projects',
        items: [
          {
            project: 'syndex',
            meta: 'via Fabernovel · Drupal 8 · six langues',
            text: "Site Drupal 8 en six langues d'un cabinet au service des représentants des salariés.",
          },
          {
            project: 'parisSaclay',
            meta: 'Drupal · bilingue',
            text: "Site institutionnel bilingue de l'université : actualités, formation, recherche et vie de campus.",
          },
        ],
      },
      faq: [
        {
          question: "La traduction par l'IA est-elle fiable ?",
          answer:
            'Les modèles actuels traduisent bien les textes courants, surtout avec un glossaire. Les pages juridiques, commerciales ou très techniques restent relues avant publication : le circuit de relecture est prévu pour ça.',
        },
        {
          question: 'Combien coûte la traduction ?',
          answer:
            "L'IA coûte quelques centimes par page. L'essai donne le coût réel pour votre site ; le calcul est détaillé dans le guide [combien coûte l'IA pour une PME](page:guideAiCost).",
        },
        {
          question: 'Quelles langues ?',
          answer:
            "Toutes les grandes langues, y compris celles qui s'écrivent de droite à gauche. La qualité est meilleure pour les langues les plus répandues : l'essai permet de la vérifier sur la vôtre.",
        },
        {
          question: 'Et le référencement ?',
          answer:
            'Chaque langue a ses propres adresses, ses métadonnées traduites et des balises hreflang qui indiquent aux moteurs de recherche quelle version montrer à qui.',
        },
        {
          question: 'Peut-on corriger une traduction à la main ?',
          answer: "Oui. Une correction manuelle est conservée et enrichit le glossaire, pour que l'erreur ne revienne pas.",
        },
      ],
    },
    mcpAdmin: {
      name: 'Administration de site via MCP',
      navLabel: 'Administration via MCP',
      navText: "Votre site modifié en le demandant à l'IA.",
      card: {
        title: 'Administration via MCP',
        text: 'Publier une actualité, changer un tarif ou remplacer une photo en le demandant à Claude ou à un autre assistant, sans ouvrir de back-office.',
        points: ['Droits limités, définis avec vous', 'Brouillon relu avant publication', 'Drupal, WordPress, site statique ou application'],
        link: "Découvrir l'administration via MCP",
      },
      contactOption: 'Administrer un site via MCP',
      meta: {
        title: 'Administrer son site en langage naturel avec un serveur MCP',
        description:
          'Serveur MCP sur mesure pour administrer votre site depuis Claude ou un autre assistant : pages, actualités, médias, avec droits limités et relecture.',
      },
      eyebrow: 'Administration via MCP',
      h1: 'Administrez votre site en le demandant, sans back-office.',
      lead: "« Ajoute une actualité sur le salon de mars », « passe le tarif de la formation à 450 € », « remplace la photo de l'accueil » : un serveur MCP permet à Claude ou à un autre assistant d'agir sur votre site, avec les seuls droits que vous lui donnez. Plus de menus à chercher ni d'outil à apprendre.",
      cta: 'Étudier votre site',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Contenus et médias',
          text: 'Créer et modifier des pages, des actualités, des fiches, des images et des documents, dans toutes les langues du site.',
        },
        {
          title: 'Droits limités',
          text: "Le serveur MCP expose une liste fermée d'actions : lire, préparer un brouillon, publier. Rien d'autre n'est possible, même si on le demande.",
        },
        {
          title: 'Brouillon avant publication',
          text: "Chaque modification est préparée en brouillon et montrée avant la mise en ligne, sauf pour les actions que vous autorisez à publier directement.",
        },
        {
          title: 'Historique et retour arrière',
          text: 'Chaque action est journalisée avec son auteur ; une version précédente se restaure en une demande.',
        },
        {
          title: 'Sur votre site actuel',
          text: "Drupal et WordPress par leurs API, un site statique par son dépôt Git, une application métier par la sienne : pas besoin de refaire le site.",
        },
        {
          title: 'Back-office en complément',
          text: 'Pour les tâches répétitives, un écran sur mesure peut cohabiter avec le serveur MCP.',
        },
      ],
      process: {
        title: 'Des droits définis avec vous avant le premier essai.',
        steps: [
          {
            title: 'Inventaire',
            text: 'Les modifications que vous faites souvent, qui les fait, et celles qui doivent rester relues.',
          },
          { title: 'Serveur MCP', text: 'Les actions, les droits et le journal développés pour votre site, testés sur une copie.' },
          { title: 'Connexion', text: "Le serveur relié à l'assistant que vous utilisez déjà, avec un accès par personne." },
          { title: 'Suivi', text: 'Actions ajoutées au fil des besoins, journal relu, droits ajustés.' },
        ],
      },
      showcase: {
        eyebrow: 'Exemples de demandes',
        title: 'Ce que vous pouvez demander',
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: "« Publie l'actualité du salon avec la photo jointe »",
            text: "L'assistant crée l'actualité, redimensionne l'image, rédige son texte alternatif et vous montre le brouillon.",
          },
          {
            title: "« Mets les horaires d'été sur toutes les pages »",
            text: 'Les pages concernées sont trouvées, modifiées en brouillon et listées pour validation.',
          },
          {
            title: "« Quelles pages n'ont pas bougé depuis un an ? »",
            text: 'Le serveur MCP sert aussi à lire : un inventaire du site en une question, pour décider quoi rafraîchir.',
          },
        ],
      },
      faq: [
        {
          question: 'Quel assistant utiliser ?',
          answer:
            "Claude ou tout assistant compatible MCP. Le protocole est un standard ouvert : le serveur reste le même si vous changez d'assistant. Le guide [qu'est-ce qu'un serveur MCP](page:guideMcp) explique son fonctionnement.",
        },
        {
          question: "L'IA peut-elle casser le site ?",
          answer:
            "Elle ne peut faire que ce que le serveur MCP autorise. La mise en page reste gérée par le site, les publications passent par un brouillon et tout se restaure. Les garde-fous sont détaillés sur la page [sécurité et données](page:security).",
        },
        {
          question: 'Faut-il changer de site ?',
          answer:
            "Pas forcément. Drupal et WordPress exposent des API sur lesquelles le serveur MCP s'appuie. Et si une [migration](page:migration) s'impose, vous gardez le même site, avec ses contenus, son design et ses adresses : seule la technologie change, pour un site plus rapide et plus simple à maintenir.",
        },
        {
          question: 'Plusieurs personnes peuvent-elles s’en servir ?',
          answer: 'Oui, chacune avec son propre accès et ses propres droits : une personne prépare, une autre publie.',
        },
      ],
    },
    aiChanges: {
      name: "Évolutions d'application par l'IA",
      navLabel: 'Évolutions par IA',
      navText: 'Votre outil modifié à votre demande, validé en préproduction.',
      card: {
        title: 'Faire évoluer son application sans coder',
        text: 'Vous décrivez la modification à Claude Code ou à Codex, elle est déployée en préproduction, vous la testez, puis vous décidez de la mise en production.',
        points: ['Demande en langage naturel', 'Préproduction pour chaque modification', 'Go / no-go avant la production'],
        link: 'Découvrir les évolutions par IA',
      },
      contactOption: "Faire évoluer une application soi-même avec l'IA",
      meta: {
        title: "Faire évoluer son application sans coder, avec l'IA",
        description:
          'Modifiez votre application en le demandant à Claude Code ou Codex : déploiement en préproduction, validation, puis go / no-go avant la production.',
      },
      eyebrow: 'Évolutions par IA',
      h1: 'Modifiez votre outil en le demandant, validez en préproduction, décidez de la mise en ligne.',
      lead: "Ajouter une colonne, changer une règle de calcul, créer un export : ces petites évolutions n'ont plus besoin d'attendre un développeur. Avec un compte GitHub et un abonnement Claude ou ChatGPT, vous demandez la modification en langage naturel ; elle est testée et déployée en préproduction, puis mise en production seulement quand vous dites go.",
      cta: 'Mettre en place le circuit',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Demande en langage naturel',
          text: "Vous décrivez le besoin à Claude Code ou à Codex, depuis le navigateur. L'agent prépare la modification à part, sans toucher à la production.",
        },
        {
          title: 'Tests automatiques',
          text: "Chaque modification passe les tests de l'application. Si un test échoue, elle ne va pas plus loin.",
        },
        {
          title: 'Préproduction',
          text: "La modification est déployée sur une adresse de préproduction, avec des données de test, pour l'essayer comme un utilisateur.",
        },
        {
          title: 'Go / no-go',
          text: 'Vous validez : la modification part en production. Vous refusez : rien ne change, et vous pouvez demander une correction.',
        },
        {
          title: 'Relecture quand il le faut',
          text: 'Les modifications sensibles (droits, données personnelles, paiements, structure de la base) sont relues par Acolad Développement avant le go.',
        },
        {
          title: 'Retour arrière',
          text: 'Chaque mise en production est réversible : la version précédente se redéploie en quelques minutes.',
        },
      ],
      process: {
        title: 'Un circuit installé une fois, utilisé à chaque évolution.',
        steps: [
          {
            title: 'Mise en place',
            text: "Dépôt GitHub à votre nom, règles du projet pour l'agent, tests, préproduction et déploiement automatique.",
          },
          {
            title: 'Demande',
            text: "Vous décrivez l'évolution à Claude Code ou à Codex ; l'agent code, lance les tests et propose la modification.",
          },
          { title: 'Préproduction', text: 'La modification est déployée automatiquement en préproduction, où vous la testez.' },
          { title: 'Go / no-go', text: 'Validée, elle part en production ; refusée, elle est corrigée ou abandonnée.' },
        ],
      },
      showcase: {
        eyebrow: "Ce qui s'y prête",
        title: 'Les évolutions à demander vous-même',
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: 'Formulaires et écrans',
            text: 'Ajouter un champ, une colonne ou un filtre, changer un libellé ou un ordre de tri.',
          },
          { title: 'Règles et calculs', text: "Modifier un barème, un seuil d'alerte ou une règle de validation." },
          {
            title: 'Exports et documents',
            text: 'Créer un export, ajouter une information à un devis ou à un PDF généré.',
          },
        ],
      },
      faq: [
        {
          question: 'Faut-il savoir coder ?',
          answer:
            "Non. Il faut savoir décrire ce que l'on veut et tester le résultat en préproduction. Le code, les tests et le déploiement sont pris en charge par l'agent et par le circuit mis en place.",
        },
        {
          question: "Et si l'IA se trompe ?",
          answer:
            "La modification reste en préproduction tant que vous ne l'avez pas validée, les tests bloquent les régressions connues, et toute mise en production se défait. Les garde-fous sont détaillés sur la page [sécurité et données](page:security).",
        },
        {
          question: 'Quels abonnements faut-il ?',
          answer:
            'Un compte GitHub et un abonnement Claude (pour Claude Code) ou ChatGPT (pour Codex), à votre nom. La mise en place du circuit et son suivi sont chiffrés à part.',
        },
        {
          question: 'Quelles évolutions confier plutôt à un développeur ?',
          answer:
            "Les changements d'architecture, les migrations de données et ce qui touche à la sécurité ou aux paiements. Ils passent par la [tierce maintenance applicative](page:tma), avec le même circuit de préproduction.",
        },
        {
          question: "Et pour une application que j'ai créée moi-même avec l'IA ?",
          answer:
            "Le même circuit s'installe après un audit du code : voir la [mise en production d'applications créées avec l'IA](page:goLive).",
        },
      ],
    },
    goLive: {
      name: "Mise en production d'applications créées avec l'IA",
      navLabel: "Mise en production d'apps IA",
      navText: "L'application que vous avez créée avec l'IA, mise en ligne proprement.",
      card: {
        title: "Mise en production d'apps créées avec l'IA",
        text: "Vous avez créé votre application avec Claude Code, Codex, Lovable ou Bolt ? Elle est auditée, sécurisée, hébergée, et dotée d'un circuit préproduction / production pour continuer à la faire évoluer.",
        points: ['Audit de sécurité et du code généré', 'Hébergement en France, sauvegardes', 'Préproduction, validation, go / no-go'],
        link: 'Découvrir la mise en production',
      },
      contactOption: "Mettre en production une application créée avec l'IA",
      meta: {
        title: "Mettre en production une application créée avec l'IA",
        description:
          'Votre application créée avec Claude Code, Codex, Lovable ou Bolt auditée, sécurisée, hébergée en France, avec préproduction et go / no-go.',
      },
      eyebrow: "Mise en production d'apps IA",
      h1: "Votre application créée avec l'IA, prête pour de vrais utilisateurs.",
      lead: "Un prototype qui fonctionne sur votre écran n'est pas encore une application en production : comptes et droits, données personnelles, sauvegardes, montée en charge, mises à jour. Acolad Développement audite le code généré, corrige ce qui doit l'être, l'héberge, et installe le circuit qui vous permet de continuer à le faire évoluer avec l'IA sans risquer la production.",
      cta: 'Faire auditer votre application',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Audit du code généré',
          text: 'Sécurité (authentification, droits, injections, secrets exposés), qualité, dépendances et performance : un rapport priorisé, en langage clair.',
        },
        {
          title: 'Corrections',
          text: 'Les failles et les fragilités corrigées avant la mise en ligne, avec des tests qui empêchent leur retour.',
        },
        {
          title: 'Hébergement',
          text: "Serveur en France, base de données sauvegardée hors site, HTTPS et supervision, ou maintien sur la plateforme où l'application a été créée.",
        },
        {
          title: 'Préproduction et production',
          text: "Deux environnements séparés, avec leurs propres données : on essaie d'un côté, les utilisateurs travaillent de l'autre.",
        },
        {
          title: 'Circuit de mise en production',
          text: 'Dépôt Git, tests et déploiement automatiques : chaque évolution passe par la préproduction et attend votre go.',
        },
        {
          title: 'Accompagnement',
          text: "Règles du projet écrites pour l'agent d'IA, relecture des modifications sensibles, et un interlocuteur quand l'IA bloque.",
        },
      ],
      process: {
        title: "De l'application qui marche chez vous à l'application en production.",
        steps: [
          {
            title: 'Audit',
            text: 'Lecture du code, des dépendances et de la configuration ; corrections nécessaires avant la mise en ligne, chiffrées.',
          },
          { title: 'Mise à niveau', text: 'Failles corrigées, secrets sortis du code, tests ajoutés sur les parcours critiques.' },
          {
            title: 'Mise en ligne',
            text: 'Préproduction et production installées, données reprises, nom de domaine branché.',
          },
          {
            title: 'Workflow continu',
            text: "Vous continuez à demander des évolutions à l'IA ; elles passent par la préproduction, puis par votre go / no-go.",
          },
        ],
      },
      showcase: {
        eyebrow: 'Le workflow',
        title: 'Chaque évolution suit le même chemin',
        kind: 'cards',
        numbered: true,
        items: [
          {
            title: 'Demande',
            text: "Vous décrivez la modification à Claude Code, à Codex ou à l'outil qui a créé l'application. Elle est préparée à part, jamais directement en production.",
          },
          {
            title: 'Tests et préproduction',
            text: "Les tests automatiques passent, puis la modification est déployée en préproduction, où vous l'essayez.",
          },
          {
            title: 'Go / no-go',
            text: 'Validée, elle part en production ; refusée, elle reste de côté. Une mise en production se défait en quelques minutes.',
          },
        ],
      },
      faq: [
        {
          question: 'Mon application a été créée avec Lovable ou Bolt : est-ce possible ?',
          answer:
            "Oui, dès lors que le code peut être récupéré, par export ou par GitHub. L'application est alors hébergée hors de la plateforme, ou y reste si c'est plus simple.",
        },
        {
          question: 'Faut-il tout réécrire ?',
          answer:
            "Rarement. Le code généré par l'IA est souvent fonctionnel mais fragile par endroits : l'audit dit précisément ce qui doit être repris avant d'ouvrir l'application à des utilisateurs.",
        },
        {
          question: 'Combien coûte la mise en production ?',
          answer:
            "L'audit est chiffré d'avance selon la taille de l'application, les corrections ensuite. L'hébergement suit les [formules d'hébergement](page:hosting).",
        },
        {
          question: 'Puis-je continuer à modifier mon application moi-même ?',
          answer:
            "Oui, c'est le but du workflow : vous gardez la main, et la préproduction protège la production. Le même circuit existe pour les [applications développées par Acolad Développement](page:aiChanges).",
        },
        {
          question: 'Mes données sont-elles en sécurité ?',
          answer: 'Les points vérifiés et les garde-fous en place sont détaillés sur la page [sécurité et données](page:security).',
        },
      ],
    },
    docAssistant: {
      name: 'Assistant sur vos documents',
      navLabel: 'Assistant documentaire',
      navText: 'Les réponses de vos documents, avec leurs sources.',
      card: {
        title: 'Assistant sur vos documents',
        text: 'Un assistant qui répond aux questions de vos équipes ou de vos clients à partir de vos documents et de vos bases, en citant ses sources.',
        points: ['Procédures, contrats, fiches, bases de connaissances', 'Réponses sourcées et vérifiables', "Droits d'accès respectés"],
        link: "Découvrir l'assistant documentaire",
      },
      contactOption: 'Créer un assistant sur ses documents',
      meta: {
        title: 'Assistant IA sur vos documents, avec ses sources',
        description:
          "Un assistant IA qui répond à partir de vos documents, procédures et bases internes, cite ses sources et respecte les droits d'accès de chacun.",
      },
      eyebrow: 'Assistant documentaire',
      h1: 'Un assistant qui connaît vos documents, et qui cite ses sources.',
      lead: "Procédures internes, contrats, fiches techniques, historique des échanges : la réponse existe quelque part, mais personne ne sait où. Acolad Développement met en place un assistant qui cherche dans vos documents, répond en langage clair et indique d'où vient chaque réponse.",
      cta: 'Étudier vos documents',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Vos sources',
          text: 'Documents partagés, GED, wiki, site, base de données ou application métier, mis à jour automatiquement quand ils changent.',
        },
        {
          title: 'Réponses sourcées',
          text: "Chaque réponse renvoie aux passages utilisés, pour vérifier en un clic. Sans source, l'assistant le dit plutôt que d'inventer.",
        },
        {
          title: 'Droits respectés',
          text: "Chacun n'obtient de réponses que sur les documents qu'il a le droit de consulter.",
        },
        {
          title: 'Là où vous travaillez',
          text: 'Dans Claude via un serveur MCP, sur votre intranet, dans une application métier ou sur votre site pour vos clients.',
        },
        {
          title: 'Qualité mesurée',
          text: 'Une série de questions de référence rejouée à chaque changement, pour vérifier que les réponses restent justes.',
        },
        {
          title: 'Données protégées',
          text: 'Hébergement choisi selon la sensibilité des documents, contrat sans entraînement sur vos données, accès journalisés.',
        },
      ],
      process: {
        title: 'Des réponses vérifiées sur vos vraies questions avant la mise en service.',
        steps: [
          { title: 'Inventaire', text: 'Les documents utiles, leurs formats, qui y a accès et les questions qui reviennent.' },
          { title: 'Prototype', text: "L'assistant branché sur un échantillon, testé sur une liste de vraies questions." },
          {
            title: 'Mise en service',
            text: 'Toutes les sources indexées, droits appliqués, assistant disponible là où vous travaillez.',
          },
          { title: 'Suivi', text: 'Questions sans réponse analysées, sources complétées, qualité mesurée dans la durée.' },
        ],
      },
      showcase: {
        eyebrow: "Exemples d'usage",
        title: 'Trois questions réglées en quelques secondes',
        kind: 'cards',
        numbered: false,
        items: [
          {
            title: 'Les procédures internes',
            text: '« Comment traiter un avoir sur une facture déjà payée ? » : la procédure, résumée, avec le lien vers le document.',
          },
          {
            title: 'Le support client',
            text: 'Les questions fréquentes de vos clients traitées sur votre site, à partir de votre documentation, avec un relais humain.',
          },
          {
            title: 'Les dossiers',
            text: '« Qu’a-t-il été convenu avec ce client en 2024 ? » : les échanges et les documents du dossier retrouvés et résumés.',
          },
        ],
      },
      faq: [
        {
          question: "Qu'est-ce qui le différencie d'un chatbot ?",
          answer:
            "Il ne répond qu'à partir de vos documents et cite ses sources. Quand l'information n'y est pas, il le dit au lieu d'inventer une réponse.",
        },
        {
          question: 'Quels formats de documents ?',
          answer:
            "PDF, Word, Excel, pages web, e-mails, contenus d'une GED ou d'une base de données. Les documents scannés passent par une reconnaissance de texte.",
        },
        {
          question: 'Mes documents sont-ils envoyés à un fournisseur d’IA ?',
          answer:
            "Seuls les passages utiles à une question le sont, dans le cadre d'un contrat qui exclut l'entraînement. Le détail est sur la page [sécurité et données](page:security).",
        },
        {
          question: 'Peut-on le brancher sur Claude ?',
          answer:
            "Oui, par un [serveur MCP](page:guideMcp) : vos équipes interrogent les documents depuis l'assistant qu'elles utilisent déjà.",
        },
      ],
    },
    portals: {
      name: 'Portails clients et extranets',
      navLabel: 'Portails et extranets',
      navText: 'Un espace en ligne pour vos clients ou partenaires.',
      card: {
        title: 'Portails clients et extranets',
        text: 'Un espace sécurisé où vos clients, partenaires ou adhérents déposent des documents, suivent leurs dossiers et échangent avec vous.',
        points: ['Comptes, rôles et droits fins', 'Dépôt et partage de documents', 'Suivi des demandes et des dossiers'],
        link: 'Découvrir les portails',
      },
      contactOption: 'Créer un portail client ou un extranet',
      meta: {
        title: 'Portail client et extranet sur mesure',
        description:
          "Développement de portails clients et d'extranets sur mesure : comptes et droits, dépôt de documents, suivi des dossiers, connectés à vos outils.",
      },
      eyebrow: 'Portails et extranets',
      h1: 'Un espace en ligne pour vos clients, sans e-mails qui se perdent.',
      lead: 'Documents envoyés par e-mail, statuts demandés par téléphone, fichiers partagés sans contrôle : un portail réunit au même endroit ce que vous échangez avec vos clients, partenaires ou adhérents. Acolad Développement le conçoit autour de vos dossiers et le connecte à vos outils.',
      cta: 'Décrire votre portail',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Comptes et droits',
          text: "Connexion sécurisée, rôles par profil, et pour chacun l'accès à ses seuls dossiers.",
        },
        {
          title: 'Documents',
          text: 'Dépôt, classement, versions et signatures, avec des relances quand une pièce manque.',
        },
        {
          title: 'Suivi des dossiers',
          text: 'Statuts, étapes, échéances et historique visibles par le client, sans avoir à appeler.',
        },
        {
          title: 'Messages et notifications',
          text: 'Échanges rattachés au dossier, alertes par e-mail aux bons moments.',
        },
        {
          title: 'Connecté à vos outils',
          text: 'CRM, logiciel de gestion, comptabilité ou GED : les données circulent sans ressaisie.',
        },
        {
          title: 'Accessible',
          text: 'Interfaces conformes aux critères RGAA, utilisables sur téléphone comme sur ordinateur.',
        },
      ],
      process: {
        title: "Un portail ouvert à quelques clients avant de l'ouvrir à tous.",
        steps: [
          { title: 'Cadrage', text: 'Les profils, les dossiers, les documents échangés et les outils à connecter.' },
          { title: 'Maquettes', text: 'Les écrans clés validés avec quelques utilisateurs avant le développement.' },
          { title: 'Pilote', text: 'Le portail ouvert à un petit groupe de clients, ajusté selon leurs retours.' },
          { title: 'Ouverture', text: 'Comptes créés, données reprises, puis maintenance et évolutions.' },
        ],
      },
      showcase: {
        eyebrow: 'Références',
        title: 'Des plateformes à droits avancés en production',
        kind: 'projects',
        items: [
          {
            project: 'obepine',
            meta: '2020 – 2021 · Drupal, PHP, TypeScript',
            text: 'Plateforme du réseau national de surveillance des eaux usées : espaces et droits avancés pour les laboratoires partenaires.',
          },
          {
            project: 'cnrs',
            meta: '2020 – 2021 · Drupal, PHP, RGAA',
            text: 'Plateforme photo et vidéo du CNRS : rôles et droits sur mesure pour les équipes éditoriales.',
          },
        ],
      },
      faq: [
        {
          question: 'Pourquoi pas un simple outil de partage de fichiers ?',
          answer:
            'Il suffit pour échanger des fichiers. Un portail ajoute ce qui est propre à votre activité : les étapes de vos dossiers, les pièces attendues, les relances et le lien avec vos outils.',
        },
        {
          question: 'Mes clients devront-ils retenir un mot de passe ?',
          answer:
            'Pas forcément : connexion par lien envoyé par e-mail, par compte Google ou Microsoft, ou par identifiant classique, selon vos clients.',
        },
        {
          question: 'Les documents sont-ils en sécurité ?',
          answer:
            'Hébergés en France, chiffrés pendant leur transfert, accessibles selon les droits de chacun, avec un journal des accès. Voir la page [sécurité et données](page:security).',
        },
        {
          question: 'Le portail peut-il évoluer après la mise en ligne ?',
          answer:
            "Oui, par la [tierce maintenance applicative](page:tma), ou en demandant vous-même les évolutions à l'IA : voir les [évolutions par IA](page:aiChanges).",
        },
      ],
    },
    dataPlatforms: {
      name: 'Plateformes de données et tableaux de bord',
      navLabel: 'Données et tableaux de bord',
      navText: 'Vos données réunies, calculées et présentées.',
      card: {
        title: 'Plateformes de données',
        text: 'Vos données dispersées réunies dans une plateforme qui les calcule, les présente en tableaux de bord et produit les rapports récurrents.',
        points: ['Imports et contrôles automatisés', 'Indicateurs et tableaux de bord', 'Rapports générés et partagés'],
        link: 'Découvrir les plateformes de données',
      },
      contactOption: 'Créer une plateforme de données',
      meta: {
        title: 'Plateforme de données et tableaux de bord sur mesure',
        description:
          "Plateformes de données sur mesure : imports automatisés, calcul d'indicateurs, tableaux de bord et rapports récurrents, à partir de vos sources.",
      },
      eyebrow: 'Plateformes de données',
      h1: 'Vos indicateurs calculés et à jour, sans tableur à reconstruire chaque mois.',
      lead: 'Exports à croiser, formules fragiles, rapport à refaire à la main chaque mois : quand les données comptent, un tableur ne suffit plus. Acolad Développement construit la plateforme qui importe vos données, calcule vos indicateurs et les présente à ceux qui en ont besoin.',
      cta: 'Parler de vos données',
      coverTitle: 'Ce que couvre la prestation',
      cover: [
        {
          title: 'Imports automatisés',
          text: 'Fichiers, API, bases de données ou saisies : vos sources importées à intervalle régulier, contrôlées et nettoyées.',
        },
        {
          title: 'Indicateurs',
          text: 'Vos règles de calcul écrites une fois, testées et documentées, au lieu de formules recopiées.',
        },
        {
          title: 'Tableaux de bord',
          text: 'Graphiques et tableaux filtrables, adaptés à chaque profil : direction, équipes, partenaires.',
        },
        {
          title: 'Rapports',
          text: "Rapports récurrents générés automatiquement en PDF ou en ligne, avec des commentaires préparés par l'IA et relus.",
        },
        {
          title: 'Droits et partage',
          text: 'Chacun voit les données qui le concernent, partenaires extérieurs compris.',
        },
        {
          title: 'Historique',
          text: 'Les données conservées dans le temps, pour comparer les périodes et suivre les tendances.',
        },
      ],
      process: {
        title: "Un premier indicateur fiable avant d'en ajouter d'autres.",
        steps: [
          { title: 'Sources', text: 'Les données disponibles, leur qualité, leur fréquence et les indicateurs attendus.' },
          {
            title: 'Premier indicateur',
            text: 'Une chaîne complète, de l’import au tableau de bord, validée sur vos chiffres.',
          },
          { title: 'Extension', text: 'Les autres indicateurs, rapports et profils ajoutés par lots.' },
          { title: 'Suivi', text: "Contrôle des imports, alertes en cas d'anomalie, évolutions." },
        ],
      },
      showcase: {
        eyebrow: 'Références',
        title: 'Des plateformes de données en production',
        kind: 'projects',
        items: [
          {
            project: 'docteurConso',
            meta: '2026 · Next.js, React, PostgreSQL',
            text: "Refonte de la plateforme d'indicateurs de durabilité en Next.js et PostgreSQL.",
          },
          {
            project: 'obepine',
            meta: '2020 – 2021 · Drupal, PHP, TypeScript',
            text: 'Traitements de données automatisés et rapports récurrents pour le réseau national de surveillance des eaux usées.',
          },
        ],
      },
      faq: [
        {
          question: 'Pourquoi pas un outil de BI du marché ?',
          answer:
            "C'est parfois la bonne réponse, et le cadrage le dit. Une plateforme sur mesure se justifie quand les calculs sont propres à votre métier, quand les données doivent être saisies ou corrigées, ou quand les licences par utilisateur pèsent.",
        },
        {
          question: 'Peut-on garder Excel ?',
          answer: "Oui, comme source ou comme export. L'important est que les calculs ne soient plus recopiés d'un fichier à l'autre.",
        },
        {
          question: "L'IA peut-elle interroger les données ?",
          answer:
            "Oui : un [serveur MCP](page:guideMcp) permet de poser des questions en langage naturel, avec des réponses calculées par la plateforme, pas estimées par l'IA.",
        },
        {
          question: 'Où sont stockées les données ?',
          answer:
            "En France, dans une base PostgreSQL sauvegardée, ou chez votre hébergeur. Voir l'[hébergement](page:hosting).",
        },
      ],
    },
  },
  sectors: {
    meta: {
      title: "Métiers : l'IA et le sur mesure par secteur d'activité",
      description:
        "Ce que l'IA et les outils sur mesure changent pour les cabinets d'avocats et comptables, la formation, l'immobilier, le BTP, l'industrie et les collectivités.",
    },
    eyebrow: 'Métiers',
    h1: "L'IA et le sur mesure, appliqués à votre métier.",
    lead: "Les mêmes briques (automatisation, serveur MCP, application sur mesure) ne servent pas aux mêmes tâches d'un métier à l'autre. Ces pages partent de votre quotidien pour montrer où elles font gagner du temps.",
    listTitle: 'Les métiers présentés',
    other: {
      title: "Votre métier n'est pas dans la liste ?",
      text: "Ces pages sont des exemples, pas une limite. Décrivez les tâches qui vous prennent du temps : la réponse dit ce que l'[IA et l'automatisation](page:ai) ou une [application métier](page:apps) peuvent y changer, et ce qu'elles ne changeront pas.",
      cta: 'Décrire votre activité',
    },
    servicesTitle: 'Les offres concernées',
    relatedTitle: 'Pour votre métier',
    items: {
      accounting: {
        name: "Cabinets d'expertise comptable",
        summary: 'Collecte des pièces, relances, tri des e-mails et outils du cabinet interrogés en langage naturel.',
        link: "Voir les cas d'usage",
        meta: {
          title: "IA et automatisation pour cabinet d'expertise comptable",
          description:
            "Automatiser la collecte des pièces, les relances et le tri des e-mails d'un cabinet comptable, avec l'IA branchée sur vos outils et un portail client.",
        },
        h1: 'Moins de relances et de saisies, plus de temps pour le conseil.',
        lead: "Pièces manquantes à réclamer, e-mails à trier, mêmes questions de clients chaque mois : une grande partie du temps d'un cabinet part dans des tâches que l'IA sait préparer. Acolad Développement la branche sur vos outils, avec des garde-fous adaptés au secret professionnel.",
        cta: 'Parler de votre cabinet',
        pains: {
          title: 'Ce qui prend du temps dans un cabinet',
          items: [
            {
              title: 'La collecte des pièces',
              text: 'Relevés, factures et justificatifs à réclamer, client par client, à chaque clôture et à chaque déclaration.',
            },
            {
              title: 'La boîte e-mail',
              text: 'Des dizaines de messages par jour à lire, classer, transmettre au bon collaborateur ou traiter.',
            },
            {
              title: 'Les questions récurrentes',
              text: 'Les mêmes demandes de clients, dont la réponse est dans vos procédures ou dans le dossier.',
            },
            {
              title: 'Des outils qui ne se parlent pas',
              text: 'Logiciel de production, GED, messagerie et tableurs de suivi, avec des ressaisies entre eux.',
            },
          ],
        },
        useCases: {
          title: "Ce que l'IA et le sur mesure peuvent prendre en charge",
          items: [
            {
              title: 'Relances de pièces automatiques',
              text: 'Les pièces manquantes repérées par dossier, des relances personnalisées envoyées et suivies, les documents reçus classés.',
              service: 'ai',
            },
            {
              title: 'Tri des e-mails entrants',
              text: 'Chaque message lu, classé par client et par sujet, résumé et transmis, avec un brouillon de réponse à valider.',
              service: 'ai',
            },
            {
              title: 'Réponses aux questions récurrentes',
              text: 'Un assistant qui répond aux collaborateurs à partir des procédures du cabinet et des notes internes, en citant ses sources.',
              service: 'docAssistant',
            },
            {
              title: 'Actualités du site publiées en une demande',
              text: "Les nouveautés fiscales et sociales publiées sur le site du cabinet en le demandant à l'assistant, relues avant la mise en ligne.",
              service: 'mcpAdmin',
            },
            {
              title: 'Portail client sur mesure',
              text: 'Dépôt des pièces, suivi des missions, documents à signer et échéances, dans un espace à vos couleurs.',
              service: 'portals',
            },
            {
              title: "Un outil de suivi à la place d'un abonnement",
              text: 'Le tableur de suivi des missions ou un logiciel facturé par utilisateur, remplacé par un outil limité à ce qui sert.',
              service: 'replacement',
            },
          ],
        },
        trust: {
          title: 'Le secret professionnel avant tout',
          text: "Le fournisseur d'IA est choisi avec un contrat qui exclut l'entraînement sur vos données, les accès de l'IA sont limités et journalisés, et les données personnelles sont écartées quand elles ne sont pas nécessaires. Le détail est sur la page [sécurité et données](page:security).",
        },
        faq: [
          {
            question: 'Est-ce compatible avec le secret professionnel ?',
            answer:
              "Oui, si les outils sont choisis en conséquence : contrat qui exclut l'utilisation des données pour l'entraînement, hébergement en Europe quand c'est exigé, accès limités et journalisés. Ces choix sont faits avant le prototype, pas après.",
          },
          {
            question: 'Faut-il changer de logiciel de production ?',
            answer:
              "Non. L'automatisation se branche sur vos outils actuels quand ils ont une API ou un export ; sinon, elle travaille à côté, sur la messagerie et les documents.",
          },
          {
            question: 'Par où commencer ?',
            answer:
              'Par la tâche la plus répétitive, souvent les relances de pièces ou le tri des e-mails. Un prototype sur vos vrais outils montre le gain avant tout engagement.',
          },
          {
            question: "Combien coûte l'IA pour un cabinet ?",
            answer:
              "Le prototype est chiffré d'avance ; l'IA à l'usage coûte de quelques euros à quelques dizaines d'euros par mois. Le calcul est détaillé dans le guide [combien coûte l'IA pour une PME](page:guideAiCost).",
          },
        ],
      },
      cutting: {
        name: 'Ateliers de découpe',
        summary: 'Devis calculés à partir des plans, demandes triées, commandes et planning machines suivis dans un outil sur mesure.',
        link: "Voir les cas d'usage",
        meta: {
          title: 'Logiciel sur mesure et IA pour atelier de découpe',
          description:
            "Laser, plasma, jet d'eau ou CNC : devis à partir des plans DXF, tri des demandes, suivi des commandes et planning machines dans un outil sur mesure.",
        },
        h1: 'Des devis en quelques minutes, des commandes suivies sans tableur.',
        lead: "Plans en pièce jointe, demandes de prix incomplètes, planning des machines sur un tableau blanc : un atelier de découpe passe beaucoup de temps à chiffrer et à coordonner. Acolad Développement développe l'outil qui calcule les devis à partir des plans, et branche l'IA sur les demandes entrantes.",
        cta: 'Parler de votre atelier',
        pains: {
          title: 'Ce qui prend du temps dans un atelier',
          items: [
            {
              title: 'Le chiffrage',
              text: 'Ouvrir chaque plan, mesurer les longueurs de coupe, compter les amorçages, appliquer le barème matière et épaisseur.',
            },
            {
              title: 'Les demandes incomplètes',
              text: 'Matière, épaisseur, quantité ou délai manquants, à réclamer avant de pouvoir chiffrer.',
            },
            {
              title: 'Le planning machines',
              text: 'Commandes, urgences et changements de tôle à arbitrer, souvent de mémoire ou dans un tableur partagé.',
            },
            {
              title: 'Le suivi client',
              text: '« Où en est ma commande ? » : des appels et des e-mails qui interrompent l’atelier.',
            },
          ],
        },
        useCases: {
          title: "Ce que l'IA et le sur mesure peuvent prendre en charge",
          items: [
            {
              title: 'Devis calculé à partir du plan',
              text: "Fichier DXF déposé, longueur de coupe et nombre d'amorçages calculés, barème appliqué : un devis prêt à valider en quelques minutes.",
              service: 'apps',
            },
            {
              title: 'Demandes entrantes triées',
              text: "E-mails et formulaires lus par l'IA : matière, épaisseur, quantités et délai extraits, informations manquantes réclamées automatiquement.",
              service: 'ai',
            },
            {
              title: 'Commandes et planning machines',
              text: 'Commandes, statuts et charge de chaque machine dans un même outil, avec un portail où le client suit sa commande.',
              service: 'apps',
            },
            {
              title: 'Barèmes modifiés sans développeur',
              text: 'Nouvelle matière, nouveau tarif, nouvel export : demandés en langage naturel, testés en préproduction, mis en ligne quand vous validez.',
              service: 'aiChanges',
            },
            {
              title: "Un outil à la place d'un ERP trop lourd",
              text: 'Un ERP ou un logiciel de devis facturé par poste, remplacé par un outil limité à votre façon de travailler.',
              service: 'replacement',
            },
            {
              title: "Un site traduit pour l'export",
              text: 'Matières, capacités machines et formulaire de demande traduits dans les langues de vos clients étrangers.',
              service: 'translation',
            },
          ],
        },
        trust: {
          title: 'Vos plans et vos tarifs restent chez vous',
          text: "L'outil est hébergé en France, le code vous appartient, et l'IA n'a accès qu'aux informations nécessaires à chaque tâche. Le calcul des devis reste un calcul, pas une estimation de l'IA. Le détail est sur la page [sécurité et données](page:security).",
        },
        faq: [
          {
            question: "L'IA calcule-t-elle les devis ?",
            answer:
              "Non : la longueur de coupe et les amorçages sont calculés par programme à partir du plan, de façon exacte et reproductible. L'IA sert à lire les demandes, à repérer les informations manquantes et à rédiger les réponses.",
          },
          {
            question: 'Quels formats de plans ?',
            answer:
              'Le DXF se lit directement. Le DWG et les fichiers 3D (STEP) passent par une conversion ; un PDF ou la photo d’un croquis servent à préparer la demande, pas à chiffrer.',
          },
          {
            question: "Et si l'atelier fait aussi du pliage ou de la finition ?",
            answer: "L'outil reprend vos opérations réelles (pliage, taraudage, finition), avec vos propres règles de prix.",
          },
          {
            question: 'Peut-on commencer petit ?',
            answer:
              'Oui, par le calcul des devis ou le tri des demandes, puis le suivi des commandes. Chaque lot est utilisable seul.',
          },
        ],
      },
      lawyers: {
        name: 'Avocats et notaires',
        summary: "Synthèse de pièces, recherche dans les dossiers et projets d'actes à partir de vos modèles, sous secret professionnel.",
        link: "Voir les cas d'usage",
        meta: {
          title: "IA pour cabinets d'avocats et études notariales",
          description:
            "Synthèse de pièces, recherche dans les dossiers, projets d'actes à partir de vos modèles : l'IA pour avocats et notaires, sous secret professionnel.",
        },
        h1: 'Moins de temps sur les pièces, plus de temps sur le conseil.',
        lead: "Dossiers de centaines de pages, recherches dans les anciens actes, premiers jets repartant des mêmes modèles : une partie du travail d'un cabinet ou d'une étude est de la lecture et de la mise en forme. Acolad Développement met l'IA au service de ce travail, avec des garde-fous adaptés au secret professionnel. La relecture et la décision restent les vôtres.",
        cta: 'Parler de votre cabinet',
        pains: {
          title: 'Ce qui prend du temps dans un cabinet ou une étude',
          items: [
            {
              title: 'La lecture des pièces',
              text: 'Conclusions, contrats, échanges et pièces adverses à lire, résumer et classer avant de pouvoir travailler.',
            },
            {
              title: 'La recherche dans les dossiers',
              text: "Retrouver une clause, un précédent ou un acte similaire dans des années d'archives.",
            },
            {
              title: 'Les premiers jets',
              text: 'Actes, courriers et conclusions qui repartent toujours des mêmes modèles, à adapter au dossier.',
            },
            {
              title: 'Les demandes des clients',
              text: "Rendez-vous, pièces à fournir, état d'avancement : des échanges qui interrompent le travail de fond.",
            },
          ],
        },
        useCases: {
          title: "Ce que l'IA et le sur mesure peuvent prendre en charge",
          items: [
            {
              title: 'Synthèse de pièces',
              text: 'Un dossier résumé en quelques pages, avec la chronologie des faits et un renvoi vers chaque pièce citée.',
              service: 'ai',
            },
            {
              title: 'Recherche dans vos dossiers',
              text: "« Retrouve les baux commerciaux avec une clause d'indexation plafonnée » : un assistant qui cherche dans vos archives et cite ses sources.",
              service: 'docAssistant',
            },
            {
              title: "Projets d'actes à partir de vos modèles",
              text: 'Les informations du dossier reportées dans vos modèles, pour un premier jet à relire et à compléter.',
              service: 'ai',
            },
            {
              title: 'Espace client sécurisé',
              text: "Pièces déposées par le client, état d'avancement du dossier et documents à signer, sans pièces jointes par e-mail.",
              service: 'portals',
            },
            {
              title: 'Données hébergées en France',
              text: 'Serveurs en France, sauvegardes hors site et accès journalisés pour les outils qui manipulent vos dossiers.',
              service: 'hosting',
            },
            {
              title: 'Un site tenu à jour sans webmaster',
              text: "Actualités juridiques et pages d'expertise publiées en le demandant à l'assistant, relues avant la mise en ligne.",
              service: 'mcpAdmin',
            },
          ],
        },
        trust: {
          title: 'Le secret professionnel avant tout',
          text: "Le fournisseur d'IA est choisi avec un contrat qui exclut l'entraînement sur vos données, l'hébergement en Europe est retenu quand il le faut, et chaque accès est journalisé. L'IA prépare, le professionnel relit et signe. Le détail est sur la page [sécurité et données](page:security).",
        },
        faq: [
          {
            question: "L'IA peut-elle rédiger un acte à ma place ?",
            answer:
              'Elle prépare un premier jet à partir de vos modèles et des éléments du dossier. La rédaction finale, la vérification et la responsabilité restent celles du professionnel.',
          },
          {
            question: 'Est-ce compatible avec le secret professionnel ?',
            answer:
              'Oui, si les outils sont choisis en conséquence : contrat sans entraînement sur les données, hébergement adapté, accès limités et journalisés. Ces choix sont faits avant le prototype.',
          },
          {
            question: 'Faut-il changer de logiciel métier ?',
            answer:
              'Non. Les outils se branchent sur votre logiciel de gestion quand il le permet, ou travaillent à côté, sur les documents et la messagerie.',
          },
          {
            question: "L'IA peut-elle se tromper dans une synthèse ?",
            answer:
              "Oui, c'est pourquoi chaque affirmation renvoie à la pièce d'où elle vient : la vérification se fait en un clic, et la synthèse reste un outil de travail, pas un avis.",
          },
        ],
      },
      consulting: {
        name: 'Cabinets de conseil',
        summary: 'Site en plusieurs langues, publications traduites, base de connaissances, extranet et outils de mission.',
        link: "Voir les cas d'usage",
        meta: {
          title: 'IA et outils sur mesure pour cabinets de conseil',
          description:
            "Site multilingue, publications traduites par l'IA, base de connaissances interrogeable, extranet clients et tableaux de bord de mission.",
        },
        h1: 'Votre expertise dans toutes les langues, vos livrables enfin retrouvés.',
        lead: 'Un site à tenir à jour en plusieurs langues, des études à traduire, des années de livrables que personne ne retrouve, des clients à qui transmettre documents et indicateurs : Acolad Développement accompagne les cabinets de conseil, comme Syndex pour son site Drupal en six langues.',
        cta: 'Parler de votre cabinet',
        pains: {
          title: 'Ce qui prend du temps dans un cabinet de conseil',
          items: [
            { title: 'Le multilingue', text: 'Un site et des publications à proposer dans plusieurs langues, et à garder alignés.' },
            {
              title: 'La capitalisation',
              text: 'Des années de missions et de livrables, difficiles à retrouver au moment de préparer une proposition.',
            },
            {
              title: 'Les échanges avec les clients',
              text: 'Documents, versions et livrables envoyés par e-mail, sans endroit de référence.',
            },
            { title: 'Les indicateurs de mission', text: 'Des tableaux reconstruits à la main pour chaque comité de pilotage.' },
          ],
        },
        useCases: {
          title: "Ce que l'IA et le sur mesure peuvent prendre en charge",
          items: [
            {
              title: 'Site multilingue',
              text: "Le site et les actualités traduits par l'IA avec votre vocabulaire, relus et tenus à jour à chaque modification.",
              service: 'translation',
            },
            {
              title: 'Base de connaissances interrogeable',
              text: '« Quelles missions ont porté sur ce sujet depuis 2020 ? » : un assistant qui cherche dans vos livrables et cite ses sources.',
              service: 'docAssistant',
            },
            {
              title: 'Extranet clients',
              text: 'Livrables, documents de travail et comptes rendus partagés avec chaque client dans un espace sécurisé.',
              service: 'portals',
            },
            {
              title: 'Tableaux de bord de mission',
              text: 'Les indicateurs de la mission calculés à partir des données du client et présentés à chaque comité.',
              service: 'dataPlatforms',
            },
            {
              title: 'Outils de diagnostic sur mesure',
              text: "Questionnaires, calculateurs et grilles d'analyse développés pour votre méthode, utilisés en mission ou par vos clients.",
              service: 'apps',
            },
            {
              title: 'Publications traduites',
              text: 'Études, notes et rapports traduits dans les langues de vos clients, avec votre glossaire.',
              service: 'translation',
            },
          ],
        },
        references: {
          title: 'Une référence multilingue',
          items: [
            {
              project: 'syndex',
              meta: 'via Fabernovel · Drupal 8 · six langues',
              text: "Site Drupal 8 en six langues d'un cabinet au service des représentants des salariés.",
            },
          ],
        },
        trust: {
          title: 'La confidentialité des missions',
          text: "Les documents de vos clients ne servent pas à entraîner les modèles, chacun n'accède qu'aux missions qui le concernent, et chaque accès est journalisé. Le détail est sur la page [sécurité et données](page:security).",
        },
        faq: [
          {
            question: 'La traduction par IA suffit-elle pour des publications ?',
            answer:
              'Pour les contenus courants, oui, avec un glossaire. Les études et les rapports qui engagent le cabinet restent relus par un traducteur ou un consultant de la langue.',
          },
          {
            question: 'Peut-on retrouver des livrables anciens ?',
            answer:
              "Oui, s'ils sont accessibles : documents partagés, GED ou archives. L'assistant les indexe et respecte les droits d'accès de chacun.",
          },
          {
            question: 'Faut-il refaire le site ?',
            answer:
              "Pas forcément. La traduction et l'administration via MCP se branchent sur le site actuel ; si une [migration](page:migration) s'impose, le site garde ses contenus, son design et ses adresses.",
          },
          {
            question: 'Par où commencer ?',
            answer: "Par le multilingue ou la base de connaissances, selon ce qui coûte le plus de temps aujourd'hui.",
          },
        ],
      },
      training: {
        name: 'Organismes de formation',
        summary: 'Inscriptions, conventions, attestations et preuves Qualiopi gérées dans un outil à vos règles.',
        link: "Voir les cas d'usage",
        meta: {
          title: 'Outil sur mesure et IA pour organisme de formation',
          description:
            "Inscriptions, conventions, convocations, attestations et indicateurs Qualiopi : un outil sur mesure et l'IA pour alléger l'administratif des formations.",
        },
        h1: "Moins d'administratif par session, des preuves Qualiopi prêtes pour l'audit.",
        lead: "Conventions, convocations, feuilles d'émargement, attestations, questionnaires de satisfaction : chaque session produit les mêmes documents, et chaque audit Qualiopi demande d'en apporter la preuve. Acolad Développement développe l'outil qui les génère à partir de vos données, et branche l'IA là où elle fait gagner du temps.",
        cta: 'Parler de votre organisme',
        pains: {
          title: 'Ce qui prend du temps dans un organisme de formation',
          items: [
            {
              title: 'Les documents de chaque session',
              text: 'Conventions, convocations, émargements et attestations à préparer, envoyer et archiver, stagiaire par stagiaire.',
            },
            {
              title: 'Les preuves Qualiopi',
              text: 'Des éléments à rassembler pour chaque indicateur du référentiel, souvent dispersés dans plusieurs outils.',
            },
            {
              title: 'Les questionnaires',
              text: 'Évaluations à chaud et à froid à envoyer, relancer et analyser pour améliorer les formations.',
            },
            {
              title: "Les outils facturés à l'usage",
              text: 'Un logiciel de gestion facturé par stagiaire ou par session, dont une partie seulement sert.',
            },
          ],
        },
        useCases: {
          title: "Ce que l'IA et le sur mesure peuvent prendre en charge",
          items: [
            {
              title: 'Inscriptions et espace stagiaire',
              text: 'Inscription en ligne, documents à fournir, convocations et supports dans un espace dédié à chaque stagiaire.',
              service: 'portals',
            },
            {
              title: 'Documents générés automatiquement',
              text: 'Conventions, convocations, attestations et certificats produits à partir de la session, prêts à signer et à envoyer.',
              service: 'apps',
            },
            {
              title: 'Tableau de bord Qualiopi',
              text: "Chaque indicateur relié aux preuves déjà produites par l'outil, pour préparer un audit sans tout rechercher.",
              service: 'dataPlatforms',
            },
            {
              title: 'Questionnaires analysés',
              text: "Réponses libres des stagiaires lues et classées par l'IA, avec une synthèse des points à améliorer par formation.",
              service: 'ai',
            },
            {
              title: 'Assistant sur vos supports',
              text: 'Stagiaires ou formateurs interrogent vos supports de cours et vos procédures, avec les sources citées.',
              service: 'docAssistant',
            },
            {
              title: "Un outil à la place d'un abonnement",
              text: "Un logiciel de gestion facturé à l'usage, remplacé par un outil limité à votre façon de travailler.",
              service: 'replacement',
            },
          ],
        },
        trust: {
          title: 'Les données des stagiaires protégées',
          text: "Hébergement en France, droits d'accès par profil, et données personnelles écartées de l'IA quand elles ne sont pas nécessaires. Le détail est sur la page [sécurité et données](page:security).",
        },
        faq: [
          {
            question: "L'outil garantit-il la certification Qualiopi ?",
            answer:
              "Non : la certification dépend de vos pratiques et de l'audit. L'outil aide à produire et à retrouver les preuves attendues pour chaque indicateur.",
          },
          {
            question: 'Peut-on reprendre les données actuelles ?',
            answer:
              'Oui : stagiaires, sessions, formateurs et historiques sont repris depuis votre outil ou vos tableurs, et vérifiés avant la bascule.',
          },
          {
            question: 'Et la signature électronique ?',
            answer:
              "Elle s'intègre par un service spécialisé : conventions et émargements signés en ligne, rattachés à la session.",
          },
          {
            question: 'Par où commencer ?',
            answer:
              "Par les documents de session, souvent le plus gros gain de temps. Le tableau de bord Qualiopi s'appuie ensuite sur ce qu'ils produisent.",
          },
        ],
      },
      realEstate: {
        name: 'Immobilier et gestion locative',
        summary: 'Annonces rédigées et traduites, demandes triées, espace propriétaires et réponses aux locataires.',
        link: "Voir les cas d'usage",
        meta: {
          title: 'IA et outils sur mesure pour agences immobilières',
          description:
            "Annonces rédigées et traduites par l'IA, demandes triées, site mis à jour en une demande, espace propriétaires : pour agences et gestionnaires.",
        },
        h1: 'Des annonces prêtes en quelques minutes, des demandes triées avant de les lire.',
        lead: "Annonces à rédiger pour chaque bien, à traduire pour la clientèle étrangère, dizaines de demandes à qualifier, questions des locataires sur le bail : une agence ou un gestionnaire passe beaucoup de temps à écrire et à répondre. Acolad Développement branche l'IA sur ces tâches et développe les outils qui manquent.",
        cta: 'Parler de votre agence',
        pains: {
          title: 'Ce qui prend du temps dans une agence',
          items: [
            { title: 'Les annonces', text: 'Descriptions à rédiger pour chaque bien, puis à adapter pour chaque portail et chaque langue.' },
            {
              title: 'Les demandes entrantes',
              text: 'Contacts des portails, e-mails et appels à qualifier : budget, secteur, délai, financement.',
            },
            {
              title: 'Les questions des locataires',
              text: "Charges, préavis, travaux, assurance : des réponses qui sont dans le bail ou le règlement, mais qu'il faut retrouver.",
            },
            {
              title: 'Le compte rendu aux propriétaires',
              text: 'Loyers, travaux, relances et documents à transmettre régulièrement à chaque propriétaire.',
            },
          ],
        },
        useCases: {
          title: "Ce que l'IA et le sur mesure peuvent prendre en charge",
          items: [
            {
              title: 'Annonces rédigées',
              text: 'À partir de la fiche du bien et de vos notes de visite, une annonce dans votre style, à relire avant publication.',
              service: 'ai',
            },
            {
              title: 'Annonces traduites',
              text: 'Les annonces et les pages du site traduites pour la clientèle étrangère, tenues à jour à chaque modification.',
              service: 'translation',
            },
            {
              title: 'Demandes qualifiées',
              text: "Chaque demande lue par l'IA : budget, secteur, critères et délai extraits, réponse préparée, contact transmis au bon négociateur.",
              service: 'ai',
            },
            {
              title: "Site d'agence mis à jour en une demande",
              text: "Nouveaux biens, biens vendus, actualités : publiés en le demandant à l'assistant, relus avant la mise en ligne.",
              service: 'mcpAdmin',
            },
            {
              title: 'Espace propriétaires',
              text: 'Comptes rendus de gestion, quittances, travaux et documents dans un espace en ligne, sans envois un par un.',
              service: 'portals',
            },
            {
              title: 'Réponses aux locataires',
              text: 'Un assistant qui répond à partir du bail, du règlement de copropriété et de vos procédures, en citant ses sources.',
              service: 'docAssistant',
            },
          ],
        },
        trust: {
          title: 'Les données de vos clients protégées',
          text: "Hébergement en France, accès limités, et données personnelles écartées de l'IA quand elles ne sont pas nécessaires. Le détail est sur la page [sécurité et données](page:security).",
        },
        faq: [
          {
            question: 'Les annonces générées sont-elles conformes ?',
            answer:
              "Les mentions obligatoires (diagnostics, honoraires, prix) viennent de la fiche du bien, pas de l'IA. L'annonce est relue avant publication.",
          },
          {
            question: 'Faut-il changer de logiciel de transaction ?',
            answer:
              'Non. Les outils se branchent sur votre logiciel quand il a une API ou un export ; sinon, ils travaillent à côté, sur la messagerie et les documents.',
          },
          {
            question: 'Quelles langues pour les annonces ?',
            answer:
              'Toutes les grandes langues. La traduction reprend votre vocabulaire et reste relue pour les annonces mises en avant.',
          },
          {
            question: 'Par où commencer ?',
            answer:
              'Par la rédaction des annonces ou le tri des demandes : deux tâches quotidiennes où le gain se mesure dès la première semaine.',
          },
        ],
      },
      construction: {
        name: 'Artisans et entreprises du BTP',
        summary: 'Devis préparés à partir de photos et de métrés, comptes rendus de chantier dictés, suivi des chantiers.',
        link: "Voir les cas d'usage",
        meta: {
          title: 'IA et outils sur mesure pour artisans du BTP',
          description:
            "Devis préparés à partir de photos et de métrés, comptes rendus de chantier dictés, suivi des chantiers et espace client : l'IA et le sur mesure pour le BTP.",
        },
        h1: 'Moins de soirées sur les devis, des comptes rendus faits sur le chantier.',
        lead: "Devis à chiffrer le soir, comptes rendus à rédiger après la journée, photos à classer, clients à tenir informés : l'administratif d'une entreprise du bâtiment se fait souvent après le travail. Acolad Développement branche l'IA sur ces tâches et développe l'outil adapté à vos chantiers.",
        cta: 'Parler de votre entreprise',
        pains: {
          title: 'Ce qui prend du temps dans une entreprise du bâtiment',
          items: [
            { title: 'Les devis', text: 'Métrés, quantités et prix à reprendre pour chaque devis, souvent le soir ou le week-end.' },
            {
              title: 'Les comptes rendus',
              text: 'Réunions de chantier, réserves et décisions à rédiger et à diffuser après coup.',
            },
            {
              title: 'Le suivi des chantiers',
              text: 'Planning, équipes, commandes de matériaux et photos dispersés entre téléphones, carnets et tableurs.',
            },
            {
              title: 'Les clients',
              text: 'Des appels pour savoir où en est le chantier, des documents à renvoyer plusieurs fois.',
            },
          ],
        },
        useCases: {
          title: "Ce que l'IA et le sur mesure peuvent prendre en charge",
          items: [
            {
              title: 'Devis préparés à partir de photos',
              text: 'Photos, notes vocales et métrés transformés en brouillon de devis à partir de votre bibliothèque de prix, à vérifier avant envoi.',
              service: 'ai',
            },
            {
              title: 'Comptes rendus dictés',
              text: 'Un message vocal sur le chantier devient un compte rendu structuré, avec les réserves et les actions, envoyé aux bonnes personnes.',
              service: 'ai',
            },
            {
              title: 'Suivi de chantier',
              text: 'Planning, équipes, commandes, photos et réserves dans un même outil, utilisable sur téléphone.',
              service: 'apps',
            },
            {
              title: 'Espace client',
              text: 'Avancement, photos, documents et factures du chantier dans un espace en ligne pour chaque client.',
              service: 'portals',
            },
            {
              title: 'Bibliothèque de prix modifiée sans développeur',
              text: 'Nouveaux tarifs fournisseurs, nouveaux ouvrages : demandés en langage naturel, testés en préproduction, en ligne quand vous validez.',
              service: 'aiChanges',
            },
            {
              title: "Un outil à la place d'un abonnement",
              text: 'Un logiciel de devis et de facturation facturé par utilisateur, remplacé par un outil limité à votre métier.',
              service: 'replacement',
            },
          ],
        },
        trust: {
          title: 'Vos prix et vos chantiers restent chez vous',
          text: "L'outil est hébergé en France, le code vous appartient, et les prix d'un devis viennent de votre bibliothèque, pas d'une estimation de l'IA. Le détail est sur la page [sécurité et données](page:security).",
        },
        faq: [
          {
            question: "L'IA peut-elle chiffrer un chantier sur photo ?",
            answer:
              'Elle aide à préparer le devis : repérer les ouvrages, reprendre vos notes et vos métrés. Les quantités se vérifient sur place et les prix viennent de votre bibliothèque ; le devis est toujours relu avant envoi.',
          },
          {
            question: 'Mes équipes devront-elles apprendre un nouvel outil ?',
            answer:
              'Le moins possible : un message vocal ou une photo suffit pour la plupart des usages, et les écrans sont limités à ce qui sert sur le chantier.',
          },
          {
            question: 'Faut-il une connexion sur le chantier ?',
            answer:
              "L'outil fonctionne sur téléphone ; les saisies faites hors connexion peuvent partir au retour du réseau, si c'est prévu dès le cadrage.",
          },
          {
            question: 'Peut-on commencer petit ?',
            answer:
              'Oui, par les comptes rendus dictés ou les devis, puis le suivi de chantier. Chaque lot est utilisable seul.',
          },
        ],
      },
      publicSector: {
        name: 'Collectivités et établissements publics',
        summary: 'Sites Drupal migrés et maintenus, accessibilité RGAA, multilingue, publication simplifiée pour les services.',
        link: "Voir les cas d'usage",
        meta: {
          title: 'Sites web pour collectivités et établissements publics',
          description:
            'Migration et maintenance de sites Drupal, accessibilité RGAA, sites multilingues et hébergement en France pour collectivités et établissements publics.',
        },
        h1: 'Des sites publics accessibles, à jour, et simples à faire vivre.',
        lead: "Un site Drupal en fin de vie, une conformité RGAA à atteindre, des contenus à proposer en plusieurs langues, des services qui veulent publier sans passer par le webmaster : Acolad Développement accompagne les acteurs publics depuis 2014, en direct ou pour le compte d'agences, notamment sur les sites de la ville d'Issy-les-Moulineaux, de l'université Paris-Saclay et du CNRS.",
        cta: 'Parler de votre site',
        pains: {
          title: 'Ce qui pèse sur un site public',
          items: [
            {
              title: 'La fin de vie de Drupal',
              text: 'Une version qui ne reçoit plus de correctifs de sécurité, et une migration à planifier avec un budget contraint.',
            },
            {
              title: "L'accessibilité",
              text: "Une obligation légale de conformité au RGAA, une déclaration d'accessibilité à publier et des contenus à corriger.",
            },
            {
              title: 'Le multilingue',
              text: 'Des pages à proposer en plusieurs langues pour les publics étrangers, et à tenir à jour.',
            },
            {
              title: 'La publication',
              text: "Des services qui dépendent d'un webmaster pour chaque actualité ou chaque mise à jour.",
            },
          ],
        },
        useCases: {
          title: "Ce que l'IA et le sur mesure peuvent prendre en charge",
          items: [
            {
              title: 'Migration Drupal',
              text: 'Drupal 7 à 10 migré vers Drupal 11 ou vers des outils plus légers, contenus et adresses repris, par un développeur certifié Acquia.',
              service: 'drupal',
            },
            {
              title: 'Mise en conformité RGAA',
              text: 'Audit, corrections du thème et des gabarits, puis maintenance pour que les nouvelles pages restent conformes.',
              service: 'tma',
            },
            {
              title: 'Site multilingue',
              text: "Pages, actualités et démarches traduites par l'IA avec votre vocabulaire, relues, et retraduites à chaque modification.",
              service: 'translation',
            },
            {
              title: 'Publication par les services',
              text: "Les agents publient une actualité ou mettent à jour une page en le demandant à l'assistant, avec relecture avant la mise en ligne.",
              service: 'mcpAdmin',
            },
            {
              title: 'Portails usagers',
              text: 'Démarches, dépôts de dossiers et suivi des demandes dans un espace en ligne accessible.',
              service: 'portals',
            },
            {
              title: 'Hébergement en France',
              text: 'Serveurs en France, sauvegardes hors site, supervision et mises à jour de sécurité.',
              service: 'hosting',
            },
          ],
        },
        references: {
          title: 'Des sites publics en production',
          items: [
            {
              project: 'issy',
              meta: 'via OWS · Drupal, TypeScript, RGAA',
              text: "Pilotage technique et développement du site de la ville, selon les critères d'accessibilité RGAA.",
            },
            {
              project: 'parisSaclay',
              meta: 'Drupal · bilingue',
              text: "Site institutionnel bilingue de l'université : actualités, formation, recherche et vie de campus.",
            },
            {
              project: 'cnrs',
              meta: '2020 – 2021 · via OWS · Drupal',
              text: 'Pilotage technique et développement de la plateforme photo et vidéo du CNRS.',
            },
          ],
        },
        trust: {
          title: 'Des données publiques hébergées en France',
          text: "Hébergement en France, accès journalisés, contrat de sous-traitance conforme au RGPD, et IA utilisée seulement là où elle est encadrée. Le détail est sur la page [sécurité et données](page:security).",
        },
        faq: [
          {
            question: 'Faut-il rester sur Drupal ?',
            answer:
              'Pas forcément. La [migration Drupal](page:drupal) compare la montée vers Drupal 11 et le passage à des outils plus légers, avec leur coût sur plusieurs années.',
          },
          {
            question: "Le RGAA s'applique-t-il à tous les sites publics ?",
            answer:
              "Les services publics et les collectivités y sont soumis, comme certaines entreprises. L'audit indique le taux de conformité actuel et les corrections prioritaires.",
          },
          {
            question: "L'IA est-elle compatible avec un service public ?",
            answer:
              "Oui, si elle est encadrée : données personnelles écartées, hébergement adapté, relecture humaine avant publication, et information des usagers quand ils échangent avec une IA.",
          },
          {
            question: 'Pouvez-vous travailler avec une agence ?',
            answer:
              "Oui, c'est le cas de plusieurs références : Acolad Développement intervient en direct ou pour le compte d'agences partenaires.",
          },
        ],
      },
    },
  },
  guides: {
    meta: {
      title: 'Guides : IA, serveur MCP et migration de site',
      description:
        "Des guides pour décider en connaissance de cause : ce qu'est un serveur MCP, combien coûte l'IA pour une PME, comment quitter WordPress sans perdre son trafic.",
    },
    eyebrow: 'Guides',
    h1: 'Des réponses claires avant de vous lancer.',
    lead: "Ce qu'est un serveur MCP, ce que coûte vraiment l'IA, comment quitter WordPress : les questions posées le plus souvent avant un projet, avec des réponses concrètes et des ordres de grandeur.",
    listTitle: 'Tous les guides',
    readLink: 'Lire le guide',
    updated: 'Mis à jour le {date}',
    keyPointsTitle: 'En bref',
    servicesTitle: 'Les offres liées',
    othersTitle: 'Autres guides',
    relatedTitle: 'Pour aller plus loin',
    items: {
      guideMcp: {
        name: "Qu'est-ce qu'un serveur MCP ?",
        summary: "Le standard qui permet à un assistant d'IA d'utiliser vos outils, expliqué sans jargon, avec ses usages et ses risques.",
        meta: {
          title: 'Serveur MCP : définition, usages et sécurité pour une PME',
          description:
            "Ce qu'est un serveur MCP (Model Context Protocol), ce qu'il permet de faire avec Claude ou un autre assistant, et comment l'utiliser sans risque.",
        },
        h1: "Qu'est-ce qu'un serveur MCP, et à quoi sert-il dans une entreprise ?",
        lead: "Un assistant d'IA sait rédiger et résumer, mais il ne voit ni vos clients, ni vos dossiers, ni votre site. Le Model Context Protocol (MCP) est le standard qui lui donne un accès contrôlé à vos outils. Voici ce qu'il permet, comment il fonctionne et comment l'utiliser sans risque.",
        updatedAt: '2026-12-18',
        readingTime: '6 min de lecture',
        keyPoints: [
          "MCP est un standard ouvert qui relie un assistant d'IA à vos outils.",
          "Le serveur MCP définit précisément ce que l'IA a le droit de faire.",
          'Le même serveur fonctionne avec Claude et les autres assistants compatibles.',
          'La sécurité repose sur des droits limités, une validation humaine et un journal.',
        ],
        sections: [
          {
            title: 'Le problème que MCP résout',
            paragraphs: [
              "Sans MCP, utiliser l'IA sur ses données revient à copier-coller : exporter un tableau, le coller dans la conversation, recopier la réponse dans l'outil. C'est lent, source d'erreurs, et chaque outil demandait jusqu'ici une intégration propre à chaque assistant.",
              "Le Model Context Protocol, publié par Anthropic fin 2024 puis adopté par la plupart des grands assistants et outils de développement, fixe une façon commune de brancher un outil sur une IA. Un outil branché une fois l'est pour tous les assistants compatibles.",
            ],
          },
          {
            title: 'Comment ça fonctionne',
            paragraphs: [
              "Trois pièces entrent en jeu : l'assistant (Claude, par exemple), le serveur MCP, et l'outil (CRM, site, base de données). Le serveur MCP décrit à l'assistant une liste d'actions possibles : « chercher un client », « créer un brouillon d'actualité », « lister les factures impayées ».",
              "Quand vous posez une question, l'assistant choisit l'action utile, le serveur l'exécute sur votre outil avec ses propres droits et renvoie le résultat. L'assistant ne touche jamais directement à la base de données : il passe par les actions que le serveur expose, et seulement celles-là.",
            ],
          },
          {
            title: 'Ce que cela permet, concrètement',
            paragraphs: [
              "Interroger ses outils en langage naturel : « quels devis envoyés le mois dernier n'ont pas eu de réponse ? ». Agir sur eux : créer un ticket, mettre à jour une fiche, publier une page. Enchaîner plusieurs outils dans une même demande : lire un e-mail, retrouver le client dans le CRM, préparer la réponse.",
              "C'est aussi une nouvelle façon d'administrer un site : au lieu d'un back-office, on demande la modification à l'assistant. Voir l'[administration de site via MCP](page:mcpAdmin).",
            ],
          },
          {
            title: 'Serveur existant ou sur mesure ?',
            paragraphs: [
              "De nombreux éditeurs publient déjà un serveur MCP officiel pour leur logiciel : c'est le premier endroit où regarder. Il suffit souvent de l'activer dans l'assistant.",
              'Un serveur sur mesure se justifie pour un outil interne ou une application métier, pour combiner plusieurs outils dans une même action, ou pour restreindre les droits plus finement que le serveur de l’éditeur : lecture seule sur certaines données, publication réservée à certaines personnes.',
            ],
          },
          {
            title: 'Les risques, et comment les maîtriser',
            paragraphs: [
              "Le premier risque est de donner trop de droits : un serveur qui peut tout supprimer finira par le faire sur une demande mal comprise. La règle est d'exposer le moins d'actions possible, en lecture seule par défaut.",
              "Le second est l'injection de consignes : un e-mail ou une page web lus par l'IA peuvent contenir des instructions malveillantes. Les actions qui engagent (envoyer, publier, payer, supprimer) passent donc par une validation humaine, et chaque action est journalisée. Le détail des garde-fous est sur la page [sécurité et données](page:security).",
            ],
          },
          {
            title: 'Par où commencer',
            paragraphs: [
              "Choisir une tâche répétitive qui oblige aujourd'hui à passer d'un outil à l'autre, vérifier si l'éditeur propose déjà un serveur MCP, puis essayer en lecture seule avant d'autoriser la moindre écriture. Un prototype branché sur vos vrais outils suffit à juger l'intérêt : c'est la démarche de l'offre [IA et automatisation](page:ai).",
            ],
          },
        ],
      },
      guideAiCost: {
        name: "Combien coûte l'IA pour une PME ?",
        summary: 'Abonnements, consommation à l’usage, mise en place : les trois postes de coût, avec des ordres de grandeur chiffrés.',
        meta: {
          title: "Combien coûte l'IA pour une PME ? Ordres de grandeur",
          description:
            "Abonnements, coût à l'usage des API et mise en place : les vrais postes de coût de l'IA en entreprise, avec des exemples chiffrés et les leviers d'économie.",
        },
        h1: "Combien coûte l'IA pour une PME ?",
        lead: "Le coût de l'IA fait souvent peur, alors qu'il se compte en euros par mois pour la plupart des usages d'une PME. Ce qui coûte, c'est surtout la mise en place. Voici les trois postes à prévoir, des exemples chiffrés et les leviers pour garder la facture sous contrôle.",
        updatedAt: '2026-12-18',
        readingTime: '7 min de lecture',
        keyPoints: [
          "Trois postes : abonnements, consommation à l'usage, mise en place.",
          "Traiter un e-mail avec un modèle de milieu de gamme coûte moins d'un centime.",
          'Le choix du modèle et le traitement par lots divisent la facture.',
          'Le bon calcul compare le coût total au temps réellement gagné.',
        ],
        sections: [
          {
            title: 'Premier poste : les abonnements',
            paragraphs: [
              "Les assistants comme Claude ou ChatGPT s'utilisent par abonnement, par personne et par mois. Les offres pour les équipes se situent autour de quelques dizaines d'euros par utilisateur et par mois, avec des conditions adaptées aux entreprises : données non utilisées pour l'entraînement, gestion centralisée des comptes.",
              "C'est le bon point de départ pour un usage individuel : rédiger, résumer, analyser un document. C'est aussi ce qui permet de se servir d'un [serveur MCP](page:guideMcp) branché sur vos outils.",
            ],
          },
          {
            title: "Deuxième poste : la consommation à l'usage",
            paragraphs: [
              "Les automatisations (tri des e-mails, traduction, génération de documents) appellent l'IA par son API, facturée au volume de texte traité, compté en tokens : environ trois quarts de mot. Le texte lu coûte moins cher que le texte écrit.",
              "En décembre 2026, un modèle de milieu de gamme comme Claude Sonnet 5.5 coûte 2 dollars par million de tokens lus et 10 dollars par million de tokens écrits ; les petits modèles coûtent jusqu'à vingt fois moins. Pour 1 000 e-mails par mois, chacun lu (environ 1 500 tokens) puis résumé avec un brouillon de réponse (environ 300 tokens), la facture est d'environ 6 dollars par mois.",
              "Une page de site d'environ 1 000 mots se traduit pour quelques centimes. Même à fort volume, l'usage d'une PME dépasse rarement quelques dizaines d'euros par mois.",
            ],
          },
          {
            title: 'Troisième poste : la mise en place',
            paragraphs: [
              "C'est le poste principal : choisir les tâches à automatiser, brancher l'IA sur vos outils, écrire les consignes, prévoir les garde-fous et tester sur vos vraies données. Il se chiffre en jours de travail, pas en abonnements.",
              "Pour limiter le risque, la démarche commence par un prototype sur une seule tâche, chiffré d'avance, qui mesure le gain réel et le coût à l'usage avant d'aller plus loin. S'y ajoutent ensuite l'hébergement des automatisations et leur suivi.",
            ],
          },
          {
            title: 'Les leviers pour maîtriser la facture',
            paragraphs: [
              "Choisir le modèle selon la tâche : un petit modèle pour classer ou extraire, un modèle plus puissant seulement pour rédiger ou raisonner. Traiter par lots ce qui n'est pas urgent : les fournisseurs facturent ce mode moitié moins cher. Réutiliser les consignes communes à chaque requête grâce à la mise en cache, qui les facture une fraction du prix.",
              "Enfin, plafonner les dépenses chez le fournisseur et suivre la consommation chaque mois : une automatisation qui tourne en boucle se voit tout de suite.",
            ],
          },
          {
            title: 'Le calcul qui compte',
            paragraphs: [
              "Le coût de l'IA se compare au temps gagné, pas à zéro. Si le tri de 1 000 e-mails prend deux minutes chacun, cela représente plus de 30 heures par mois. Une automatisation qui en économise la moitié rembourse vite sa mise en place, même avec une consommation de quelques dizaines d'euros.",
              "À l'inverse, une tâche rare ou qui demande toujours un jugement humain ne vaut pas forcément d'être automatisée : le prototype sert aussi à le dire. L'offre [IA et automatisation](page:ai) commence par là.",
            ],
          },
        ],
      },
      guideWordpress: {
        name: 'Quitter WordPress sans perdre son référencement',
        summary: 'Quand partir, vers quoi, et comment garder ses positions dans les moteurs de recherche pendant la migration.',
        meta: {
          title: 'Quitter WordPress sans perdre son référencement',
          description:
            'Quand quitter WordPress, vers quels outils, et comment migrer contenus, adresses et référencement sans perte : les étapes d’une migration réussie.',
        },
        h1: 'Quitter WordPress sans perdre son référencement',
        lead: "Extensions à mettre à jour chaque semaine, failles de sécurité, site qui ralentit : beaucoup de sites WordPress coûtent plus en entretien qu'ils ne rapportent. Voici quand il vaut la peine de partir, vers quoi, et comment migrer sans perdre ses positions dans les moteurs de recherche.",
        updatedAt: '2026-12-18',
        readingTime: '6 min de lecture',
        keyPoints: [
          "Partir a du sens quand l'entretien coûte plus que le site ne rapporte.",
          'Un site moderne sans extensions est plus rapide et plus sûr.',
          "Chaque ancienne adresse doit rediriger vers la nouvelle.",
          'Rester sur WordPress est parfois le bon choix.',
        ],
        sections: [
          {
            title: "Les signes qu'il est temps de partir",
            paragraphs: [
              "Des dizaines d'extensions à mettre à jour, dont certaines ne sont plus maintenues. Un constructeur de pages qui alourdit chaque page. Des licences premium à renouveler chaque année. Des alertes de sécurité : la grande majorité des failles publiées sur WordPress concernent des extensions, pas le cœur du logiciel.",
              "Si votre site change peu et que l'administration se limite à quelques actualités, vous payez l'entretien d'un outil bien plus complexe que votre besoin.",
            ],
          },
          {
            title: 'Vers quoi migrer',
            paragraphs: [
              "Pour un site vitrine ou éditorial, un site statique généré par un outil moderne comme Astro est plus rapide, n'a presque rien à mettre à jour et n'offre quasiment pas de prise aux attaques. Le contenu s'administre via un [serveur MCP](page:mcpAdmin), en le demandant à l'IA, ou dans un back-office sur mesure.",
              'Pour un site avec des comptes, des formulaires complexes ou des données métier, une application Next.js ou Node.js prend le relais, avec seulement les fonctions utiles.',
            ],
          },
          {
            title: 'Garder son référencement',
            paragraphs: [
              "C'est le point le plus important. Avant la migration, toutes les adresses du site sont inventoriées : pages, articles, catégories, images, fichiers. Chaque ancienne adresse reçoit une redirection permanente (301) vers la nouvelle, et aucune page qui reçoit du trafic ne disparaît sans redirection.",
              "Les titres, descriptions, textes alternatifs des images et données structurées sont repris à l'identique ou améliorés. Après la bascule, la Search Console permet de vérifier que les redirections fonctionnent et que les pages sont réindexées : une baisse de quelques jours est normale, une baisse durable signale une redirection manquante.",
            ],
          },
          {
            title: "Les étapes d'une migration",
            paragraphs: [
              "Un audit d'abord : contenus, extensions réellement utilisées, formulaires, trafic par page. Puis la reprise des contenus par script, sans ressaisie, sur un environnement de recette où chaque page se vérifie. La bascule se fait à une date convenue, avec retour arrière possible, et les redirections sont contrôlées dans les jours qui suivent.",
              'Le détail de la démarche est sur la page [migration WordPress](page:wordpress).',
            ],
          },
          {
            title: 'Quand rester sur WordPress',
            paragraphs: [
              "Une boutique WooCommerce complexe, une équipe de rédacteurs habituée à l'outil, une extension métier sans équivalent : dans ces cas, un WordPress allégé, avec moins d'extensions et une maintenance régulière, reste souvent le meilleur choix. L'audit sert aussi à le dire.",
            ],
          },
        ],
      },
    },
  },
  security: {
    meta: {
      title: 'Sécurité et données : IA, code et hébergement',
      description:
        "Comment vos données sont protégées : choix du fournisseur d'IA, droits limités des serveurs MCP, préproduction, hébergement en France et RGPD.",
    },
    eyebrow: 'Sécurité et données',
    h1: "Ce que l'IA peut voir, ce qu'elle peut faire, et où sont vos données.",
    lead: "Brancher l'IA sur ses outils ou la laisser modifier une application pose des questions légitimes. Voici les règles appliquées sur chaque projet, des données confiées aux modèles jusqu'à l'hébergement.",
    sections: [
      {
        title: "Les données confiées à l'IA",
        items: [
          {
            title: 'Le bon fournisseur, le bon contrat',
            text: "Les modèles sont utilisés via des offres professionnelles dont le contrat exclut l'entraînement sur vos données. Quand une contrainte l'exige, un modèle hébergé en Europe est retenu.",
          },
          {
            title: 'Le minimum nécessaire',
            text: "Chaque tâche ne reçoit que les informations dont elle a besoin. Les données personnelles sont écartées ou pseudonymisées quand elles ne sont pas utiles.",
          },
          {
            title: 'Une conservation limitée',
            text: "Les échanges avec l'IA ne sont conservés que le temps nécessaire au suivi et à la correction des automatisations.",
          },
        ],
      },
      {
        title: "Ce que l'IA a le droit de faire",
        items: [
          {
            title: 'Des droits limités',
            text: "Un [serveur MCP](page:guideMcp) expose une liste fermée d'actions, en lecture seule par défaut. Ce qui n'est pas prévu est impossible, même si on le demande.",
          },
          {
            title: 'Une validation humaine',
            text: "Les actions qui engagent (envoyer, publier, payer, supprimer) attendent une validation. L'IA prépare, une personne décide.",
          },
          {
            title: 'Un journal de chaque action',
            text: "Chaque action est enregistrée avec sa demande d'origine et son auteur, pour comprendre et corriger.",
          },
          {
            title: 'Les consignes cachées',
            text: "Un e-mail ou une page lus par l'IA peuvent contenir des instructions malveillantes : un contenu externe ne déclenche jamais seul une action sensible.",
          },
        ],
      },
      {
        title: 'Le code et les mises en production',
        items: [
          {
            title: 'Le code chez vous',
            text: "Le code est dans un dépôt à votre nom. Rien n'est verrouillé, même en cas de changement de prestataire.",
          },
          {
            title: 'Préproduction et go / no-go',
            text: "Toute modification, qu'elle vienne d'un développeur ou d'un agent d'IA, passe par les tests et la préproduction avant votre validation. Voir les [évolutions par IA](page:aiChanges).",
          },
          {
            title: 'Des secrets hors de portée',
            text: "Mots de passe, clés d'API et accès aux serveurs ne sont jamais dans le code ni accessibles à l'agent d'IA.",
          },
          { title: 'Le retour arrière', text: 'Chaque mise en production se défait en quelques minutes.' },
        ],
      },
      {
        title: 'Hébergement et RGPD',
        items: [
          {
            title: 'Hébergé en France',
            text: "Serveurs en France chez un hébergeur français, sauvegardes hors site, HTTPS et mises à jour de sécurité. Voir l'[hébergement](page:hosting).",
          },
          {
            title: 'Un contrat de sous-traitance',
            text: "Quand Acolad Développement traite des données personnelles pour vous, ses engagements sont écrits dans un contrat conforme à l'article 28 du RGPD.",
          },
          {
            title: 'La transparence envers vos utilisateurs',
            text: "Un assistant qui répond à vos clients se présente comme une IA, comme le demande le règlement européen sur l'IA.",
          },
        ],
      },
    ],
    servicesTitle: 'Les offres concernées',
    faq: [
      {
        question: 'Mes données servent-elles à entraîner les modèles ?',
        answer:
          "Non : seules des offres dont le contrat l'exclut sont utilisées. Ce point est vérifié avant chaque projet et indiqué dans la proposition.",
      },
      {
        question: "Peut-on utiliser l'IA sans que les données quittent l'Europe ?",
        answer:
          "Oui, avec des modèles hébergés dans l'Union européenne. Le choix se fait au cadrage, avec ses conséquences sur la qualité et le coût.",
      },
      {
        question: "Que se passe-t-il si l'IA se trompe ?",
        answer:
          "Les actions qui engagent sont validées par une personne et chaque action est journalisée : une erreur se voit, se comprend et se corrige. En cas de doute, une automatisation s'arrête et demande, plutôt que d'agir.",
      },
      {
        question: "Le secret professionnel est-il compatible avec l'IA ?",
        answer:
          'Oui, avec les précautions décrites ici. C’est le cas des [cabinets d’expertise comptable](page:accounting), soumis au secret professionnel.',
      },
    ],
  },
  work: {
    meta: {
      title: 'Réalisations : applications métier et sites Drupal',
      description:
        "Projets menés par Acolad Développement depuis 2014 : CNRS Images, OVHcloud, Ville d'Issy-les-Moulineaux, réseau Obépine, Docteur Conso, Syndex.",
    },
    eyebrow: 'Réalisations',
    h1: 'Des plateformes en production, pour des acteurs publics et privés.',
    lead: "Applications métier, sites Drupal institutionnels, plateformes de données : une sélection de projets menés depuis 2014, en direct ou pour le compte d'agences partenaires.",
    caseStudyLink: "Lire l'étude de cas",
    items: [
      {
        project: 'cnrs',
        meta: '2020 – 2021 · via OWS · Drupal',
        text: 'Pilotage technique et développement de la plateforme photo et vidéo du CNRS.',
        points: [
          'Migration du catalogue de médias existant vers la nouvelle plateforme',
          'Rôles et droits sur mesure pour les équipes éditoriales',
          'Thème Twig / SCSS développé selon les critères RGAA',
        ],
        tags: ['Drupal', 'PHP', 'MySQL', 'Twig', 'SCSS'],
      },
      {
        project: 'ovhcloud',
        meta: '2023 – 2026 · Applications métier',
        text: "Fonctionnalités métier sur les plateformes web d'OVHcloud, du besoin à la mise en production.",
        points: [
          'Applications React et Next.js, intégrées à Drupal 10 et 11 ou déployées à part',
          "Tests end-to-end et d'intégration avec Playwright",
          'Optimisation des performances et des temps de réponse',
        ],
        tags: ['TypeScript', 'React', 'Next.js', 'Drupal 10 / 11', 'Playwright'],
        caseStudy: true,
      },
      {
        project: 'issy',
        meta: 'via OWS · Drupal',
        text: "Pilotage technique et développement du site de la ville. Intégration Twig, SCSS et TypeScript selon les critères d'accessibilité RGAA.",
        tags: ['Drupal', 'Twig', 'SCSS', 'TypeScript', 'RGAA'],
      },
      {
        project: 'obepine',
        meta: '2020 – 2021 · Université Paris 1 Panthéon-Sorbonne · Applications métier',
        text: 'Plateforme de rapports du réseau national de surveillance des eaux usées.',
        points: [
          'Automatisation des traitements de données et des rapports récurrents',
          'Gestion avancée des droits pour les laboratoires partenaires',
        ],
        tags: ['Drupal', 'PHP', 'Twig', 'TypeScript'],
      },
      {
        project: 'hospital',
        meta: 'via OWS · Drupal',
        text: "Pilotage technique et développement du site public de l'hôpital.",
        tags: ['Drupal'],
      },
      {
        project: 'docteurConso',
        meta: '2026 · Toulouse · Applications métier',
        text: "Refonte de la plateforme d'indicateurs de durabilité en Next.js et PostgreSQL.",
        tags: ['Next.js', 'React', 'PostgreSQL', 'shadcn', 'Tailwind CSS'],
      },
    ],
    othersTitle: 'Autres projets',
    others: [
      {
        project: 'syndex',
        meta: 'via Fabernovel · Drupal 8',
        text: "Site Drupal 8 en six langues d'un cabinet au service des représentants des salariés.",
      },
      {
        project: 'meetToTravel',
        meta: 'Drupal',
        text: "Réseau social pour rencontrer d'autres voyageurs et trouver des compagnons de voyage.",
      },
      {
        project: 'parisSaclay',
        meta: 'Drupal',
        text: "Site institutionnel bilingue de l'université : actualités, formation, recherche et vie de campus.",
      },
    ],
  },
  caseStudy: {
    meta: {
      title: 'OVHcloud : applications React sur des données Drupal',
      description:
        "Étude de cas OVHcloud (2023-2026) : applications React et TypeScript avec Zustand, alimentées par Drupal 10/11, édition de contenu en direct, tests Playwright.",
    },
    back: 'Toutes les réalisations',
    eyebrow: 'Étude de cas · Applications métier',
    h1: 'OVHcloud : des applications React sur des données Drupal, avec édition de contenu en direct.',
    facts: [
      { label: 'Client', lines: ['OVHcloud'] },
      { label: 'Période', lines: ['2023 – 2026'] },
      { label: 'Intervention', lines: ['Développement TypeScript / React'] },
    ],
    stackTitle: 'Stack technique',
    stack: ['TypeScript', 'React', 'Next.js', 'Zustand', 'Drupal 10 / 11', 'PHP', 'Twig', 'SCSS', 'Playwright'],
    achievementsTitle: 'Réalisations',
    achievements: [
      'Applications React et Next.js déployées hors de Drupal',
      'Applications React intégrées dans Drupal 10 et 11',
      "Tests end-to-end et d'intégration avec Playwright",
      'Optimisation des performances et des temps de réponse',
    ],
    intro:
      "De 2023 à 2026, Acolad Développement a travaillé avec les équipes web d'OVHcloud pour concevoir et livrer des fonctionnalités métier, du besoin à la mise en production.",
    sections: [
      {
        title: 'Le contexte',
        paragraphs: [
          "Les plateformes web d'OVHcloud reposent sur Drupal 10 et 11. Une partie des fonctionnalités métier y prend la forme d'applications React : certaines sont intégrées dans Drupal, d'autres sont déployées à part et alimentées par des sources de données variées.",
        ],
      },
      {
        title: 'Une application React alimentée par Drupal',
        paragraphs: [
          "L'application est écrite en TypeScript avec React, et son état est géré avec Zustand. Ses données viennent de Drupal, qui reste l'outil de travail des équipes éditoriales.",
          "Elle intègre l'édition de contenu en direct sur ces données Drupal : les contributeurs modifient le contenu là où il s'affiche.",
        ],
      },
      {
        title: 'Qualité et méthode de travail',
        paragraphs: [
          "Les tests end-to-end et d'intégration ont été mis en place et maintenus avec Playwright, avec un travail continu sur les performances : Core Web Vitals et temps de réponse.",
          'La qualité du code passe par les revues, le refactoring et le partage de bonnes pratiques avec les développeurs. Le travail se faisait en Scrum et en Kanban, avec les équipes produit, UX et métier.',
        ],
      },
    ],
    next: { label: 'Projet suivant', project: 'issy', link: 'Voir le projet' },
  },
  about: {
    meta: {
      title: "À propos d'Acolad Développement, société créée en 2014",
      description:
        'Acolad Développement, société de développement web créée en 2014 en Haute-Garonne par Raphaël Apard, développeur fullstack certifié Acquia et Opquast.',
    },
    eyebrow: 'La société',
    h1: 'Une société de développement web, depuis 2014.',
    lead: "Acolad Développement connecte l'IA aux outils des entreprises, conçoit des applications web sur mesure, puis les héberge et les maintient, pour des entreprises et des institutions. La société est basée en Haute-Garonne et travaille avec des clients partout en France.",
    timeline: {
      eyebrow: 'Repères',
      title: 'Vingt ans de web, dont plus de dix à son compte.',
      items: [
        { year: '2006', text: "Premiers développements web en PHP, à l'Université Toulouse 1 Capitole." },
        {
          year: '2011',
          text: 'Développement Drupal en agence à Toulouse : Laboratoires Pierre Fabre, Aerospace Valley, labOrange.',
        },
        { year: '2014', text: "Création d'Acolad Développement.", highlight: true },
        {
          year: '2017',
          text: 'Début de cinq années de formation de développeurs web chez Simplon, en parallèle des projets clients.',
        },
        { year: '2023', text: "Trois ans avec les équipes web d'OVHcloud sur des applications React et Drupal." },
      ],
    },
    founder: {
      eyebrow: 'Le fondateur',
      name: 'Raphaël Apard',
      text: "Développeur fullstack, Raphaël intervient sur tout le cycle de vie des applications web : architecture, développement, intégration continue, mise en production et maintenance. C'est lui qui répond à vos messages, écrit le code et suit votre projet dans la durée.",
      portraitAlt: 'Portrait de Raphaël Apard',
    },
    commitments: {
      title: 'Quatre engagements',
      items: [
        { title: 'Un interlocuteur unique', text: "Pas d'intermédiaire entre vous et la personne qui développe." },
        {
          title: 'Un code qui reste le vôtre',
          text: "Dépôt, documentation et accès vous appartiennent. Rien n'est verrouillé.",
        },
        {
          title: 'Une qualité vérifiable',
          text: 'Tests automatisés, accessibilité et bonnes pratiques Opquast, mesurés et non promis.',
        },
        {
          title: 'Des chiffrages clairs',
          text: "Chaque évolution est estimée avant d'être lancée, et le temps passé est rendu visible.",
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
        { label: 'Données', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Apache Solr'] },
        {
          label: 'Qualité et livraison',
          items: ['CI/CD', 'Docker', 'Playwright', 'Vitest', 'Jest', 'Cypress', 'BackstopJS', 'Apache', 'Nginx'],
        },
      ],
    },
  },
  contact: {
    meta: {
      title: 'Contact : parler de votre projet web',
      description:
        "Contacter Acolad Développement à Toulouse pour automatiser avec l'IA, développer une application métier, héberger ou maintenir un site.",
    },
    eyebrow: 'Contact',
    h1: 'Parlons de votre projet.',
    lead: "Des tâches à automatiser, une application à créer ou à reprendre, un site à héberger ou à maintenir : quelques lignes suffisent pour commencer.",
    details: {
      email: 'E-mail',
      phone: 'Téléphone',
      address: 'Implantation',
      addressLines: ['Toulouse, Revel, et à distance partout en France'],
    },
    next: {
      title: 'Pour gagner du temps',
      steps: [
        'Le contexte : qui vous êtes et ce qui existe déjà.',
        "L'objectif : ce que le projet doit permettre.",
        'Les contraintes connues : échéance, budget, technologies imposées.',
      ],
    },
    form: {
      name: 'Nom',
      company: 'Société ou organisme',
      email: 'E-mail',
      need: 'Votre besoin',
      otherNeed: 'Autre demande',
      message: 'Votre message',
      messageHint: 'Contexte, technologies en place, échéance : tout ce qui aide à vous répondre utilement.',
      privacy:
        'Les informations saisies servent uniquement à répondre à votre demande. Voir les [mentions légales](page:legal).',
      submit: 'Envoyer la demande',
      sent: "Merci, votre message est bien envoyé. Vous recevrez une réponse à l'adresse indiquée.",
      failed: `L'envoi n'a pas abouti. Réessayez dans un instant, ou écrivez directement à [${email}](mailto:${email}).`,
    },
  },
  legal: {
    meta: {
      title: 'Mentions légales',
      description: "Mentions légales, données personnelles et cookies du site d'Acolad Développement.",
    },
    h1: 'Mentions légales',
    updated: 'Dernière mise à jour : 17 novembre 2026',
    updatedAt: '2026-11-17',
    tocLabel: 'Sommaire',
    sections: [
      {
        id: 'editeur',
        title: 'Éditeur du site',
        paragraphs: [
          '**Acolad Développement**, société par actions simplifiée unipersonnelle (SASU) au capital de 1 000 €',
          'Siège social : 27 avenue de Sorèze, 31250 Revel, France',
          'RCS Toulouse 807 777 917 · SIRET 807 777 917 00038',
          'TVA intracommunautaire : FR29807777917',
          `Téléphone : +33 6 13 78 91 34 · E-mail : [${email}](mailto:${email})`,
        ],
      },
      {
        id: 'publication',
        title: 'Directeur de la publication',
        paragraphs: ["Raphaël Apard, président d'Acolad Développement."],
      },
      {
        id: 'hebergement',
        title: 'Hébergement',
        paragraphs: [
          '**o2switch**, SAS au capital de 100 000 €, RCS Clermont-Ferrand 510 909 807',
          'Chemin des Pardiaux, 63000 Clermont-Ferrand, France',
          'Téléphone : 04 44 44 60 40 · [o2switch.fr](https://www.o2switch.fr)',
        ],
      },
      {
        id: 'propriete-intellectuelle',
        title: 'Propriété intellectuelle',
        paragraphs: [
          'Les textes, la mise en page et les photographies de ce site appartiennent à Acolad Développement, sauf mention contraire. Toute reproduction ou réutilisation sans autorisation écrite préalable est interdite.',
          "Les logos et captures d'écran des clients restent la propriété de leurs titulaires respectifs. Ils sont reproduits uniquement pour illustrer les projets réalisés.",
        ],
      },
      {
        id: 'donnees-personnelles',
        title: 'Données personnelles',
        paragraphs: [
          `Ce site n'a pas d'espace client. Le formulaire de contact transmet votre message par e-mail à Acolad Développement : il n'est pas enregistré sur le site. Pour limiter les abus, une empreinte de votre adresse IP (et non l'adresse elle-même) est conservée une heure au plus. Les seules autres données personnelles traitées sont celles que vous transmettez en écrivant à [${email}](mailto:${email}), et les données de mesure d'audience décrites plus bas.`,
          'Responsable du traitement : Acolad Développement, représentée par Raphaël Apard. Vos e-mails servent uniquement à répondre à votre demande et à suivre la relation commerciale. Ils sont conservés au plus 3 ans après le dernier échange et ne sont jamais transmis à des tiers.',
          `Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition sur vos données, ainsi que du droit de définir des directives sur leur sort après votre décès. Pour exercer ces droits, écrivez à [${email}](mailto:${email}) ; une réponse vous est apportée dans un délai d'un mois. Vous pouvez aussi adresser une réclamation à la [CNIL](https://www.cnil.fr/fr/plaintes).`,
        ],
      },
      {
        id: 'cookies',
        title: "Cookies et mesure d'audience",
        paragraphs: [
          "La fréquentation du site est mesurée avec Matomo, installé sur un serveur d'Acolad Développement (stats.acolad.net, hébergé en France par o2switch). Les statistiques servent uniquement à comprendre l'usage du site : elles ne sont ni transmises à des tiers ni croisées avec d'autres données, les adresses IP sont anonymisées et les données sont conservées 25 mois au plus.",
          "Matomo dépose deux cookies : `_pk_id` (identifiant de visiteur, 13 mois) et `_pk_ses` (session, 30 minutes). Ainsi configurée, cette mesure d'audience est exemptée de consentement selon les recommandations de la CNIL. Vous pouvez néanmoins la refuser ci-dessous : un cookie `mtm_consent_removed` (13 mois) mémorise alors votre refus.",
          "Le sélecteur de langue dépose un cookie `lang` (12 mois) qui mémorise votre choix. Aucun cookie publicitaire ni de réseau social n'est utilisé.",
        ],
      },
    ],
    optOut: {
      label: 'Mesurer mes visites avec Matomo',
      on: 'Vos visites sont mesurées de façon anonyme.',
      off: 'Vos visites ne sont plus mesurées sur ce navigateur.',
      unavailable:
        "La mesure d'audience ne fonctionne pas dans ce navigateur (JavaScript désactivé ou bloqueur de contenu) : vos visites ne sont pas mesurées.",
    },
  },
  notFound: {
    meta: { title: 'Page introuvable', description: "Cette page n'existe pas ou plus." },
    eyebrow: 'Erreur 404',
    h1: "Cette page n'existe pas, ou plus.",
    text: "L'adresse a peut-être changé avec la nouvelle version du site. Les pages ci-contre sont un bon point de départ.",
    cta: "Retour à l'accueil",
    navLabel: 'Pages principales',
  },
};
