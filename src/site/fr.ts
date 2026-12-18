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
  nav: { services: 'Services', work: 'Réalisations', about: 'À propos', contact: 'Contact' },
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
        ['Hébergées et maintenues.', 'Par celui qui connaît le code.'],
      ],
      pause: "Mettre l'animation en pause",
      play: "Relancer l'animation",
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
            "Un serveur MCP (Model Context Protocol) permet à un assistant d'IA comme Claude d'agir sur votre site : créer une page, modifier un texte, ajouter une image. Il définit précisément ce que l'IA a le droit de faire, et chaque modification reste relue avant publication. Voir aussi [IA et automatisation](page:ai).",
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
      subServicesTitle: 'Maintenance et migration',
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
            "Cela dépend du fournisseur et du contrat. Le modèle et son hébergement sont choisis avec cette contrainte, et les données personnelles sont écartées ou anonymisées quand c'est nécessaire.",
        },
        {
          question: "Combien coûte l'IA à l'usage ?",
          answer:
            'Le coût dépend du volume de requêtes et du modèle. Il est estimé pendant le prototype, puis suivi et plafonné en production.',
        },
      ],
    },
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
