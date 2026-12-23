export type Project = {
  slug: string;
  title: string;
  /** Nom court : plan de la zone 3D et enseigne du bâtiment. Par défaut, le titre. */
  shortTitle?: string;
  tagline: string;
  /** Méta-description (120-160 car.) — sinon tagline + résultat, souvent trop long. */
  metaDescription?: string;
  featured: boolean;
  order: number;
  category: "Marketplace" | "API" | "Application" | "Site & back-office" | "Jeu mobile" | "E-commerce" | "Extension" | "Migration";
  stack: string[];
  result: string;
  /** Lien de l'image (URL externe ou /fichier dans public/) — optionnel, sinon visuel généré. */
  image?: string;
  demoUrl?: string;
  codeUrl?: string;
  /** Cas d'étude. */
  problem: string;
  solution: string[];
  decisions: string;
  metrics: { label: string; value: string }[];
  learned: string;
};

/** Réalisations réelles — servent de cas d'étude crédibles. */
export const projects: Project[] = [
  {
    slug: "amazscript-marketplace",
    shortTitle: "AmazScript",
    metaDescription:
      "Cas d'étude : marketplace de scripts en production avec Laravel et Next.js : paiements Stripe, payouts Wise, licences et scan de sécurité des produits.",
    title: "AmazScript Marketplace",
    tagline:
      "Marketplace full-stack pour vendre des scripts : paiements Stripe, payouts internationaux, licences et scan de sécurité.",
    featured: true,
    order: 1,
    category: "Marketplace",
    stack: ["Laravel 12", "Next.js 14", "TypeScript", "PostgreSQL", "Stripe", "Wise", "Filament v3", "Docker"],
    result:
      "Une marketplace complète et opérée en production : les auteurs sont payés à l'international et chaque produit est scanné avant publication. Paiements Stripe, payouts Wise, licences et conformité fiscale inclus.",
    image: "/projets/amazscript.webp",
    demoUrl: "https://amazscript.com",
    problem:
      "Les développeurs qui vendent leurs scripts se heurtent aux commissions élevées des places de marché généralistes, qui ignorent les besoins spécifiques du code : livraison sous licence, protection anti-fuite, payouts transfrontaliers et conformité fiscale (DAC7).",
    solution: [
      "Marketplace à deux faces (auteurs / acheteurs) : dépôt de produit, checkout, avis, litiges et back-office. API Laravel 12 (181+ endpoints) découplée d'un front Next.js 14 (52 pages, App Router).",
      "Paiements Stripe complets (PaymentIntents, 3D Secure, webhooks), reversement aux auteurs via Wise (virement IBAN) et système de solde interne ; Stripe Connect pour les extensions de support.",
      "Livraison sécurisée : génération et téléchargement de ZIP filigranés (watermark) par acheteur pour tracer les fuites.",
      "Sécurité produit automatisée : chaque ZIP uploadé est scanné (antivirus ClamAV + analyse SAST) avant mise en vente ; 2FA, OAuth (Google/GitHub) et KYC via Stripe Identity.",
      "Conformité & ops : reporting fiscal DAC7, tableaux de bord Filament v3 (21 écrans), files d'attente Laravel Horizon, stockage Cloudflare R2, déploiement Docker Compose sur VPS derrière Traefik.",
    ],
    decisions:
      "Architecture headless Laravel + Next.js pour découpler un back robuste d'un front rapide et SEO-friendly ; séparation nette paiements (Stripe) / payouts (Wise + solde interne) pour absorber les contraintes bancaires transfrontalières sans dépendre d'un seul fournisseur ; scans SAST + ClamAV en jobs asynchrones pour garantir la sûreté du catalogue sans bloquer l'upload ; 1 200+ tests automatisés pour verrouiller les parcours critiques (paiement, licence, payout).",
    metrics: [
      { label: "Endpoints REST", value: "181+" },
      { label: "Tests automatisés", value: "1 200+" },
      { label: "Modèles Eloquent", value: "44" },
    ],
    learned:
      "Construire une marketplace, c'est surtout orchestrer des tiers (Stripe, Wise, KYC, fiscalité DAC7) sans jamais compromettre l'intégrité des paiements. La discipline de test et l'isolation des flux (checkout, payout, licence) sont ce qui permet d'itérer sereinement sur un domaine où la moindre erreur touche à l'argent.",
  },
  {
    slug: "laracommerce-api",
    shortTitle: "LaraCommerce",
    metaDescription:
      "Cas d'étude : API REST e-commerce Laravel 12 prête pour la production : 325+ endpoints, paiements Stripe, admin Filament et 100 % de couverture de tests.",
    title: "LaraCommerce API",
    tagline: "API REST e-commerce Laravel 12 : 325+ endpoints, prête pour la production",
    featured: true,
    order: 1,
    category: "API",
    stack: ["Laravel 12", "PHP 8.5+", "MySQL 8.4", "Redis", "Stripe", "Meilisearch", "Filament v3", "Docker"],
    result:
      "Une API e-commerce complète et prête pour la production : 325+ endpoints, paiements Stripe, admin Filament et 100% de couverture de tests.",
    image: "/projets/laracommerce.webp",
    demoUrl: "https://amazscript.com/products/laracommerce-api-complete-e-commerce-backend-laravel-12-x9jkbo",
    problem:
      "Les boutiques qui veulent un front sur mesure (Vue, Next.js, mobile) ont besoin d'un back-end e-commerce fiable et découplé, sans s'enfermer dans un CMS monolithique.",
    solution: [
      "API REST headless de 325+ endpoints répartis sur 25+ modules : catalogue, panier, commandes, paiements, stocks, marketing et fidélité.",
      "Authentification Sanctum (double token) + OAuth social (Google, Facebook, Apple) et contrôle d'accès par rôles (57 permissions).",
      "Paiements Stripe complets : PaymentIntents, 3D Secure/SCA, webhooks, remboursements, portefeuille interne et paiement à la livraison.",
      "Recherche Meilisearch (tolérance aux fautes, facettes, autocomplétion), inventaire multi-entrepôts, multi-langue (EN/FR/AR) et multi-devise (7).",
      "Admin Filament v3 (46 écrans), documentation VitePress et déploiement Docker Compose en une commande (12 services).",
    ],
    decisions:
      "Laravel 12 pour la vélocité et la robustesse de son écosystème ; architecture modulaire (Services + Form Requests + Resources) pour rester lisible à 300+ endpoints ; 2 452 tests automatisés (100% de couverture) pour verrouiller les parcours critiques (commande, paiement, stock).",
    metrics: [
      { label: "Endpoints REST", value: "325+" },
      { label: "Couverture de tests", value: "100% (2 452)" },
      { label: "Modèles Eloquent", value: "88" },
    ],
    learned:
      "Maintenir une API lisible à 325+ endpoints avec 100% de couverture impose une discipline stricte de modularité, de nommage et de tests, un socle qui accélère chaque nouvelle intégration front.",
  },
  {
    slug: "bipol-co-france",
    shortTitle: "BIPOL' & Co",
    metaDescription:
      "Cas d'étude : site public et back-office sur mesure pour une association nationale de santé mentale, publication statique découplée et RGPD sans reCAPTCHA.",
    title: "BIPOL' & Co France",
    tagline:
      "Site public statique et back-office français pour une association nationale, conçus pour être tenus seule par une bénévole non technique.",
    featured: true,
    order: 2,
    category: "Site & back-office",
    stack: ["Astro 5", "NestJS 11", "TypeScript", "PostgreSQL 17", "Prisma 6", "Tailwind CSS", "Docker", "nginx"],
    result:
      "Un site en ligne depuis novembre 2026, mis à jour en autonomie par la présidente de l'association. Le site public ne touche jamais la base de données, il reste debout même si le back-office s'arrête.",
    image: "/projets/bipol-co-france.webp",
    demoUrl: "https://www.bipolcofrance.fr",
    problem:
      "Une association nationale d'entraide pour les personnes vivant avec un trouble bipolaire, animée par des bénévoles eux-mêmes concernés, sans budget ni compétence technique interne. Il fallait un site crédible à la fois pour un public fragile et pour des professionnels de santé, maintenable sans prestataire : un CMS classique aurait transformé chaque correction d'horaire en appel au développeur.",
    solution: [
      "Site public entièrement statique en Astro 5, 18 pages générées, 26 composants, aucun framework JavaScript côté client. Événements, articles, partenaires et catégories sont lus dans des fichiers de données, jamais dans une base.",
      "Back-office NestJS 11, Prisma 6 et PostgreSQL 17, rédigé intégralement en français jusqu'aux noms de variables, 33 routes et 8 modèles de données, avec des formulaires écrits pour quelqu'un qui n'a jamais administré un site.",
      "Publication en un clic. Le back-office exporte la base vers les fichiers du site, relance la construction Astro en arrière-plan et bascule la nouvelle version. Un verrou interdit deux constructions simultanées, et l'interface signale en permanence s'il reste des modifications pas encore en ligne.",
      "Médiathèque d'images sécurisée. Aucun fichier reçu n'est servi tel quel, sharp le ré-encode systématiquement en WebP redimensionné, ce qui neutralise au passage un fichier piégé déguisé en image.",
      "Formulaire de contact protégé sans reCAPTCHA, pour éviter le transfert de données vers Google et le bandeau de consentement qu'il impose. Pièges invisibles sur le champ, le délai de saisie et les liens, plus une limitation de débit nginx par adresse IP appliquée aux seules requêtes d'envoi.",
      "Exploitation sur VPS en Docker Compose, déploiement par script qui vérifie la configuration nginx avant de la recharger, en-têtes de sécurité et politique de sécurité du contenu générée au build avec l'empreinte de chaque script intégré.",
    ],
    decisions:
      "Découplage strict entre le site public et la base de données, parce que le vrai risque d'un projet associatif n'est pas la charge mais l'abandon : un site statique survit à une base éteinte, à un back-office en panne et à un serveur que plus personne ne surveille. Refus de reCAPTCHA par conformité RGPD, la CNIL ayant déjà sanctionné son usage sans consentement préalable. Interface d'administration et code en français pour coller au vocabulaire métier de l'association et permettre une reprise par un autre développeur sans traduction mentale.",
    metrics: [
      { label: "Pages statiques", value: "18" },
      { label: "Routes back-office", value: "33" },
      { label: "Framework JS côté client", value: "aucun" },
    ],
    learned:
      "Le livrable n'est pas le site, c'est l'autonomie de la personne qui le tient. La moitié des décisions techniques se sont jouées sur une phrase d'aide, un libellé de bouton ou un message expliquant pourquoi une modification n'est pas encore visible. Sur ce type de projet, la qualité se mesure à ce que le système continue de faire quand plus personne ne le regarde.",
  },
  {
    slug: "dominos-antillais",
    shortTitle: "Dominos Antillais",
    metaDescription:
      "Cas d'étude : jeu mobile de dominos antillais en 3D avec Unity et un serveur temps réel .NET : parties en ligne, micro, abonnement Apple et site vitrine.",
    title: "Dominos Antillais",
    tagline:
      "Jeu mobile 3D multijoueur : parties en temps réel entre amis, micro à table et abonnement intégré.",
    featured: true,
    order: 2,
    category: "Jeu mobile",
    stack: ["Unity 6", "C#", ".NET 10", "WebSocket", "PostgreSQL", "Vivox", "Blender", "Docker"],
    result:
      "Un jeu 3D jouable seul contre l'ordinateur ou en ligne entre amis, avec son serveur et son site déjà en production. L'application iPhone est en phase d'essai avant sa sortie sur l'App Store ; Android suivra.",
    image: "/projets/dominos-antillais.webp",
    demoUrl: "https://dominosantillais.fr",
    problem:
      "Aux Antilles, le domino se joue à trois ou à quatre, chacun pour soi, avec ses propres règles : boudé, jeu bloqué, cochon. Les applications de dominos généralistes misent surtout sur d'autres variantes. L'enjeu : retrouver l'ambiance d'une vraie table sur téléphone, avec une partie en ligne qui continue même si un joueur perd sa connexion.",
    solution: [
      "Jeu 3D sous Unity : quatre personnages antillais animés, dominos brassés et posés à la main, voix, émojis créoles et adversaires joués par l'ordinateur.",
      "Multijoueur en temps réel : serveur C# / .NET 10 en WebSocket, amis et invitations par pseudo, revanche, classement et discussion au micro avec Vivox.",
      "Connexions mobiles instables prises en charge : l'ordinateur remplace le joueur absent, qui retrouve sa place à son retour.",
      "Modèle économique adapté au jeu entre amis : seul celui qui lance la partie s'abonne, ses invités jouent gratuitement. Abonnement Apple vérifié côté serveur et publicités récompensées contre l'ordinateur.",
      "Confiance et confidentialité : filtre de pseudos, blocage et signalement, protection du compte avec Apple, suppression du compte depuis le jeu.",
      "Ops & site : déploiement Docker Compose sur VPS derrière Caddy, sauvegardes quotidiennes, site vitrine animé et optimisé pour le référencement, sans cookie ni traceur.",
    ],
    decisions:
      "Serveur seul juge de la partie : il distribue les dominos et valide chaque coup, pour empêcher la triche ; règles écrites une seule fois en C# et partagées entre le jeu et le serveur, pour qu'ils ne se contredisent jamais ; environnements d'essai et de production entièrement séparés ; déploiement en une commande qui lance les essais, sauvegarde les comptes, contrôle le résultat et remet l'ancienne version en cas d'échec.",
    metrics: [
      { label: "Lignes de C#", value: "16 000+" },
      { label: "Personnages 3D animés", value: "4" },
      { label: "Joueurs par table", value: "3 à 4" },
    ],
    learned:
      "Dans un jeu en ligne, le plus difficile n'est pas la partie qui se passe bien, mais tout ce qui l'interrompt : réseau coupé, application fermée, joueur qui part. Prévoir ces cas dès la conception et les rejouer avec des joueurs simulés permet de faire évoluer le jeu sans casser les parties.",
  },
  {
    slug: "systeme-reservation",
    shortTitle: "Réservation",
    metaDescription:
      "Cas d'étude : système de réservation auto-hébergé en Vue 3, Node.js et PostgreSQL : calendrier 6 vues, formulaires sur mesure, zéro double réservation.",
    title: "Système de réservation",
    tagline: "Système de réservation self-hosted en Vue 3, Node/Express et PostgreSQL",
    featured: true,
    order: 2,
    category: "Application",
    stack: ["Vue 3", "Tailwind CSS v4", "Node.js 20", "Express", "Sequelize", "PostgreSQL 16", "MinIO", "Docker"],
    result:
      "Un système de réservation complet et auto-hébergé : calendrier sur mesure (6 vues), formulaires personnalisables et zéro double réservation.",
    image: "/projets/booking.webp",
    demoUrl: "https://amazscript.com/products/booking-system-multi-resource-booking-calendar-vuejs-3-nodejs-7qjqp2",
    problem:
      "Les activités sur rendez-vous (salons, cliniques, studios, coachs) ont besoin d'un outil de réservation qu'elles maîtrisent, sans commission ni abonnement mensuel, et sans dépendre d'un agenda tiers.",
    solution: [
      "Calendrier 100% sur mesure (6 vues : mois, semaine, jour, timeline, ressources) avec glisser-déposer complet : créer, déplacer, redimensionner.",
      "Formulaires de réservation configurables par ressource : 19 types de champs personnalisés, avec durée et prix automatiques.",
      "Page publique de réservation avec détection de conflits (aucune double réservation) et blocs d'indisponibilité respectés.",
      "Tableau de bord admin (filtres, pagination, créneaux), e-mails traduits + rappel automatique J-1, upload de fichiers (MinIO/S3).",
    ],
    decisions:
      "Vue 3 (Composition API, Pinia, Tailwind v4) pour une UI réactive ; Node 20/Express + Sequelize côté API ; PostgreSQL 16 pour garantir l'intégrité des créneaux au niveau base plutôt qu'en applicatif. Sécurité JWT (bcrypt, Helmet, rate limiting) et déploiement Docker en une commande.",
    metrics: [
      { label: "Vues calendrier", value: "6 (sur mesure)" },
      { label: "Champs personnalisés", value: "19 types" },
      { label: "Langues", value: "13" },
    ],
    learned:
      "La prévention des collisions se joue en base, pas dans l'UI : une contrainte PostgreSQL bien posée est plus fiable que dix vérifications côté client, et un calendrier sur mesure évite d'hériter des limites d'une lib tierce.",
  },
  {
    slug: "litequote-woocommerce",
    shortTitle: "LiteQuote",
    metaDescription:
      "Cas d'étude : plugin WooCommerce de devis ultra-léger (moins de 120 KB) qui remplace « Ajouter au panier » par une demande de devis, avec PDF et e-mails.",
    title: "LiteQuote pour WooCommerce",
    tagline: "Plugin WooCommerce de devis ultra-léger : vanilla JS, moins de 120 KB",
    featured: true,
    order: 3,
    category: "E-commerce",
    stack: ["WordPress", "WooCommerce", "PHP", "JavaScript (vanilla)", "PDF"],
    result:
      "Un plugin de devis ultra-léger qui remplace « Ajouter au panier » par « Demander un devis », avec e-mails pro, PDF et tableau de bord.",
    image: "/projets/litequote.webp",
    demoUrl: "https://amazscript.com/products/litequote-for-woocommerce-request-a-quote-plugin-i7f0cs",
    problem:
      "Beaucoup de boutiques B2B ou d'artisans vendent des produits qui se négocient : le tunnel d'achat classique ne convient pas, il faut demander un devis plutôt que payer immédiatement.",
    solution: [
      "Remplace le bouton d'achat par une modale de devis AJAX pré-remplie (accessible ARIA, responsive), sans recharger la page.",
      "E-mails HTML professionnels avec devis PDF joint (A4, logo, tableau de prix) et réponse au client en un clic.",
      "Tableau de bord des demandes dans WooCommerce : filtres par statut, recherche, actions groupées, export CSV.",
      "Intégration WhatsApp (3 modes), mode catalogue, anti-spam sans reCAPTCHA (honeypot + limitation de débit) et 7 langues.",
    ],
    decisions:
      "JavaScript vanilla ES6+ sans jQuery : moins de 120 KB (≈30× plus léger que les concurrents), zéro impact sur le PageSpeed. Aucune API externe, aucun cookie, aucun service Google : conforme RGPD par conception, toutes les données restent sur le serveur.",
    metrics: [
      { label: "Poids du plugin", value: "< 120 KB" },
      { label: "Dépendances JS", value: "0 (vanilla)" },
      { label: "Langues", value: "7" },
    ],
    learned:
      "Concevoir un plugin riche (PDF, tableau de bord, WhatsApp) tout en restant sous 120 KB force à choisir le vanilla JS et à éliminer chaque dépendance superflue. La performance devient une fonctionnalité vendable.",
  },
  {
    slug: "tab-manager-pro",
    shortTitle: "Tab Manager",
    metaDescription:
      "Cas d'étude : extension Chrome qui range vos onglets en groupes grâce à l'IA, avec 5 moteurs au choix dont Ollama, qui fonctionne 100 % en local.",
    title: "Tab Manager Pro",
    tagline: "Extension Chrome qui range les onglets par l'IA, avec 5 moteurs au choix",
    featured: false,
    order: 4,
    category: "Extension",
    stack: ["JavaScript", "Chrome Extension API", "Chrome i18n", "LLM (5 fournisseurs)"],
    result:
      "Range des dizaines d'onglets en groupes intelligents et colorés en un clic, avec le moteur IA de son choix, dont Ollama 100% local.",
    image: "/projets/tab-manager.webp",
    demoUrl: "https://amazscript.com/products/tab-manager-pro-ai-tab-organizer-rdalkm",
    problem:
      "Les utilisateurs intensifs accumulent des dizaines d'onglets ; les trier et les retrouver devient un frein. Un assistant IA peut regrouper, nommer et sauvegarder tout ça en un clic.",
    solution: [
      "Regroupement intelligent : l'IA analyse titres et URLs pour créer des groupes d'onglets natifs Chrome, colorés et étiquetés.",
      "5 moteurs IA au choix : Claude, GPT, Gemini, Mistral ou Ollama (100% local et hors-ligne).",
      "Sessions & espaces de travail : sauvegarde fenêtres + groupes + onglets, restauration en un clic, espaces thématiques (Travail, Recherche…).",
      "Panneau IA en langage naturel (« ferme les doublons », « groupe par thème », « enregistre cette session ») avec historique des commandes.",
    ],
    decisions:
      "Architecture multi-fournisseurs pour ne pas enfermer l'utilisateur dans une seule IA et permettre le 100% local via Ollama ; conception privacy-first : seuls les titres et URLs sont envoyés au fournisseur choisi, aucune donnée de navigation collectée, aucun tracking.",
    metrics: [
      { label: "Moteurs IA", value: "5 au choix" },
      { label: "Confidentialité", value: "100% local (Ollama)" },
      { label: "Langues", value: "3" },
    ],
    learned:
      "Concevoir une intégration IA « fournisseur-agnostique » demande d'abstraire proprement l'appel LLM, un pattern réutilisable au-delà de l'extension.",
  },
];

export const getFeatured = () =>
  projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);

export const getAllSorted = () => [...projects].sort((a, b) => a.order - b.order);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const categories = ["Tous", "Marketplace", "API", "Application", "Site & back-office", "Jeu mobile", "E-commerce", "Extension", "Migration"] as const;
