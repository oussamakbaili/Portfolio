export type Project = {
  title: string
  category: string
  year: string
  company: string
  role: string
  description: string
  image: string
  tech: string[]
  achievements: string[]
  features: string[]
  githubUrl: string
  liveUrl: string
  codeActive: boolean
  showInTimeline?: boolean
}

export type CareerTimelineItem = {
  year: string
  company: string
  title: string
  description: string
  technologies: string[]
  achievements: string[]
  url: string | null
}

export const projects: Project[] = [
  {
    title: "Henzo Sushi",
    category: "RESTAURATION",
    year: "2026",
    company: "Henzo Sushi",
    role: "Web Developer - Henzo Sushi",
    description:
      "Plateforme de commande en ligne pour Henzo Sushi à Casablanca. Le menu est organisé par catégories, des boxes aux pièces signature, avec un panier, le suivi de commande et une interface bilingue français / anglais. Le parcours est pensé pour consulter l'offre clairement et commander sans friction.",
    image: "/images/henzo.png",
    tech: ["Laravel", "PHP", "Tailwind CSS", "JavaScript", "Vite"],
    achievements: ["Commande en ligne", "Menu bilingue", "Suivi de commande"],
    features: ["Catalogue sushi", "Boxes et formules", "Panier", "Suivi de commande", "Français et anglais", "Livraison"],
    githubUrl: "",
    liveUrl: "https://henzo-sushi.com/",
    codeActive: false,
  },
  {
    title: "Didasko",
    category: "ÉDUCATION",
    year: "2026",
    company: "Didasko International School",
    role: "Web Developer - Didasko",
    description:
      "Site vitrine de Didasko International School, école privée trilingue à Casablanca, de la maternelle au lycée. La plateforme présente l'établissement, ses quatre cycles, la vie scolaire et la galerie, puis accompagne les familles vers la découverte de l'école et la préparation de l'inscription.",
    image: "/images/didasko.png",
    tech: ["Astro", "Vite", "HTML5", "CSS3", "JavaScript"],
    achievements: ["Site vitrine", "Quatre cycles", "Parcours d'inscription"],
    features: ["Présentation de l'école", "Cycles scolaires", "Vie à Didasko", "Galerie", "Admissions", "Prise de contact"],
    githubUrl: "https://github.com/oussamakbaili/DidaskoSchool",
    liveUrl: "https://didasko.ma/",
    codeActive: true,
  },
  {
    title: "Bento Chef Samir",
    category: "RESTAURATION",
    year: "2026",
    company: "Bento Chef Samir",
    role: "Web Developer - Bento Chef Samir",
    description:
      "Interface de caisse pour Bento Chef Samir. La prise de commande s'appuie sur le catalogue complet : sélection des produits, panier en direct, choix entre sur place et livraison, application des promotions, puis confirmation avec impression du reçu. L'outil couvre aussi l'historique des commandes, le Z du jour et la consultation des produits.",
    image: "/images/bento.png",
    tech: ["Laravel", "PHP", "JavaScript", "HTML5", "CSS3"],
    achievements: ["Caisse complète", "Panier en direct", "Reçu imprimable"],
    features: ["Nouvelle commande", "Catalogue produits", "Sur place et livraison", "Promotions", "Historique", "Z du jour", "Impression du reçu", "Totaux HT et TTC"],
    githubUrl: "",
    liveUrl: "https://bentochefsamir.store/",
    codeActive: false,
  },
  {
    title: "ToubCar Mobile",
    category: "MOBILE",
    year: "2026",
    company: "ToubCar",
    role: "Mobile Developer - ToubCar",
    description:
      "Application mobile Expo / React Native pour ToubCar, connectée à l'API de production. Expérience native pour clients, agences et administrateurs : recherche de véhicules, réservations, messagerie, paiements et notifications push. Architecture moderne avec Expo Router, React Query et Zustand, alignée sur les fonctionnalités de la plateforme web.",
    image: "/images/toubcar-mobile.png",
    tech: ["React Native", "Expo", "TypeScript", "Expo Router", "React Query", "Zustand", "Axios", "EAS"],
    achievements: ["App multi-rôles", "Notifications push", "Parité web/mobile"],
    features: ["Recherche véhicules", "Réservations", "Messagerie", "Paiements", "Espace Admin", "Espace Agence", "Notifications push", "Auth sécurisée"],
    githubUrl: "https://github.com/oussamakbaili/ToubCar-Mobile",
    liveUrl: "https://toubcar.com/",
    codeActive: true,
  },
  {
    title: "ToubCar",
    category: "E-COMMERCE",
    year: "2026",
    company: "ToubCar",
    role: "Web Developer (Freelance)",
    description:
      "Système complet de gestion de location de voitures avec trois tableaux de bord distincts (Admin, Agence, Client). Plateforme robuste permettant la gestion complète du cycle de location : réservations en ligne, gestion de flotte, suivi des paiements, système de wishlist, et interface d'administration avancée. Solution full-stack développée avec Laravel et React, offrant une expérience utilisateur optimale et une gestion efficace des opérations de location automobile.",
    image: "/images/Toubcar.png",
    tech: ["Laravel", "Blade", "PHP", "React", "MySQL", "JavaScript", "Tailwind CSS", "Vite"],
    achievements: ["3 Tableaux de bord", "Gestion multi-rôles", "Système de réservation", "Interface moderne"],
    features: ["Dashboard Admin", "Dashboard Agence", "Dashboard Client", "Gestion de flotte", "Système de réservation", "Wishlist", "Gestion des paiements", "Recherche avancée"],
    githubUrl: "https://github.com/oussamakbaili/CarAgency.git",
    liveUrl: "https://toubcar.com/",
    codeActive: true,
  },
  {
    title: "SolHub",
    category: "JEUX",
    year: "2026",
    company: "Freelance",
    role: "Web Developer - SolHub",
    description:
      "Plateforme web dédiée au solitaire : encyclopédie des variantes, jeux jouables directement dans le navigateur et guides de stratégie. De Klondike à Spider, FreeCell ou Pyramid, SolHub regroupe les règles, les conseils et l'accès immédiat aux parties, sans téléchargement ni inscription.",
    image: "/images/onlinesolitaire.png",
    tech: ["HTML5", "CSS3", "JavaScript"],
    achievements: ["Jeux en navigateur", "Guides de stratégie", "Multiples variantes"],
    features: ["Klondike", "Spider Solitaire", "FreeCell", "Pyramid", "TriPeaks", "Guides débutant à avancé", "Blog hebdomadaire", "Sans téléchargement"],
    githubUrl: "",
    liveUrl: "https://onlinesolitaire.online/",
    codeActive: false,
  },
  {
    title: "CDDAM",
    category: "ASSOCIATION",
    year: "2025",
    company: "Club des Dirigeants des Associations Maroc",
    role: "Web Developer - CDDAM",
    description:
      "Plateforme web complète pour le Club des Dirigeants des Associations Maroc (CDDAM), une communauté dédiée aux leaders associatifs marocains. Solution full-stack moderne intégrant un système de gestion de membres, packs d'adhésion, gestion d'activités et événements, blog interactif, témoignages, partenariats stratégiques, et espace membre MyCDDAM. Architecture robuste avec authentification multi-niveaux, interface d'administration avancée, et support multilingue (FR, AR, EN) via i18next. Plateforme conçue pour faciliter le réseautage, le partage d'expériences et le développement professionnel des dirigeants d'associations au Maroc.",
    image: "/images/CDDAM.png",
    tech: ["Laravel 10", "PHP", "MySQL", "React 18", "React Router", "Vite", "Bootstrap 5.3", "i18next", "Axios", "HTML5", "CSS3", "JavaScript"],
    achievements: ["Architecture Full-Stack", "Multilingue (FR/AR/EN)", "Gestion complète", "Interface moderne"],
    features: ["Gestion membres", "Packs adhésion", "Activités & Événements", "Blog interactif", "Témoignages", "Partenariats", "Espace MyCDDAM", "Administration avancée", "Newsletter", "Recherche avancée"],
    githubUrl: "",
    liveUrl: "https://cddam.org/",
    codeActive: false,
  },
  {
    title: "INSCRIPTION AIAIS",
    category: "GESTION",
    year: "2026",
    company: "Association Initiative Al Amal",
    role: "Web Developer - Inscription AIAIS",
    description:
      "Plateforme web de gestion des candidatures et bénéficiaires pour l'Association Initiative Al Amal. Les étudiants et professionnels soumettent leur dossier en ligne avec documents (CIN, baccalauréat, relevés), tandis que les administrateurs examinent, acceptent ou refusent les candidatures via un tableau de bord. Notifications email automatiques et suivi des bénéficiaires par niveau d'études.",
    image: "/images/inscription.png",
    tech: ["Laravel", "Blade", "PHP", "MySQL", "JavaScript", "Tailwind CSS", "Laravel Mail"],
    achievements: ["Candidatures en ligne", "Espace admin", "Notifications email"],
    features: ["Formulaire candidature", "Upload documents", "Tableau de bord", "Acceptation / Refus", "Gestion bénéficiaires", "Filtrage & recherche", "Emails automatiques"],
    githubUrl: "https://github.com/oussamakbaili/Inscription-AIAIS",
    liveUrl: "https://inscription.aiais.org/",
    codeActive: true,
  },
  {
    title: "SYSTÈME D'ARCHIVAGE",
    category: "GESTION",
    year: "2025",
    company: "Association Initiative Al Amal",
    role: "Web Developer - Système d'Archivage",
    description:
      "Système de gestion d'archives RH et Financières avec éditeur Excel intégré. Application web complète permettant la gestion, l'archivage et la recherche de documents RH et financiers avec fonctionnalités avancées d'édition Excel directement dans l'interface.",
    image: "/images/systeme d'archivage.png",
    tech: ["Laravel", "Blade", "PHP", "MySQL", "Excel API"],
    achievements: ["Gestion centralisée", "Éditeur Excel intégré", "Recherche avancée"],
    features: ["Archivage RH", "Archivage Financier", "Éditeur Excel", "Recherche documents", "Gestion catégories"],
    githubUrl: "https://github.com/oussamakbaili/espace-archive-management.git",
    liveUrl: "https://espace.aiais.org/",
    codeActive: true,
  },
  {
    title: "PLATEFORME ÉDUCATIVE",
    category: "FULL-STACK",
    year: "2025",
    company: "Association Initiative Al Amal",
    role: "Web Developer (Stage)",
    description:
      "Plateforme web unifiée pour l'administration, enseignants et étudiants avec automatisation de présence via QR Code et gestion complète des cours, notes et emplois du temps.",
    image: "/images/centrealamal.png",
    tech: ["Laravel", "HTML5", "CSS3", "JavaScript", "QR Code API"],
    achievements: ["Automatisation 100%", "Interface intuitive", "Gestion temps réel"],
    features: ["QR Code présence", "Gestion cours", "Notes étudiants", "Emplois du temps"],
    githubUrl: "https://github.com/oussamakbaili/Centre_Al_Amal.git",
    liveUrl: "https://education.oussama.dev",
    codeActive: true,
  },
  {
    title: "GESTION MÉDICALE",
    category: "HEALTHCARE",
    year: "2024",
    company: "Société Telepac Technologie",
    role: "Web Developer (Stage)",
    description:
      "Plateforme web de gestion médicale avec interfaces intuitives pour la gestion des dossiers patients, planification des rendez-vous et tableau de bord dynamique.",
    image: "/placeholder.svg",
    tech: ["Laravel", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
    achievements: ["Solution complète", "Interface ergonomique", "Prêt production"],
    features: ["Dossiers patients", "Planification RDV", "Tableau de bord", "Historique médical"],
    githubUrl: "https://github.com/oussama-kbaili/gestion-medicale",
    liveUrl: "https://medical.oussama.dev",
    codeActive: true,
  },
  {
    title: "SUPERSTOCK",
    category: "GESTION",
    year: "2023",
    company: "Société SCZ Le Chameau",
    role: "Web Developer (Stage)",
    description:
      "A comprehensive stock management application for supermarkets. SuperStock is a robust web-based stock management application tailored for supermarket operations. Developed by Imad Guidouh as a freelance project, this application leverages modern web technologies to provide an efficient and user-friendly solution for inventory control. Key Features: User management with role-based access control, Product catalog management, Purchase and sales order processing, Supplier and customer relationship management, Real-time stock tracking and updates, Automated invoice generation. The application is built with a focus on scalability and ease of use, making it suitable for supermarkets of various sizes. It demonstrates the effective use of UML diagrams, including use case and class diagrams, in the design process, ensuring a well-structured and maintainable codebase.",
    image: "/images/superstock.png",
    tech: ["Django", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
    achievements: ["Role-based Access", "Real-time Updates", "UML Design", "Scalable Architecture"],
    features: ["User Management", "Product Catalog", "Order Processing", "Supplier Management", "Real-time Tracking", "Invoice Generation"],
    githubUrl: "https://github.com/oussamakbaili/Gestion-de-stock.git",
    liveUrl: "https://superstock.oussama.dev",
    codeActive: true,
  },
  {
    title: "APIS BACKEND",
    category: "BACKEND",
    year: "2023",
    company: "Arcane Studios",
    role: "Développeur Backend (Freelance)",
    description:
      "APIs robustes et solutions backend sur mesure incluant systèmes de gestion de données, authentification utilisateurs et logique métier pour projets clients.",
    image: "/api-documentation-interface.jpg",
    tech: ["Django", "Laravel", "MySQL", "PostgreSQL", "REST APIs"],
    achievements: ["APIs performantes", "Livraison rapide", "Solutions sur mesure"],
    features: ["REST APIs", "Authentification", "Gestion données", "Microservices"],
    githubUrl: "https://github.com/oussama-kbaili/backend-apis",
    liveUrl: "https://api.oussama.dev",
    codeActive: false,
  },
]

/** Career timeline derived from projects — stays in sync automatically. */
export function getCareerTimeline(): CareerTimelineItem[] {
  return [...projects]
    .filter((project) => project.showInTimeline !== false)
    .sort((a, b) => Number(b.year) - Number(a.year))
    .map((project) => ({
      year: project.year,
      company: project.company,
      title: project.role,
      description: project.description,
      technologies: project.tech,
      achievements: project.achievements,
      url: project.liveUrl || null,
    }))
}
