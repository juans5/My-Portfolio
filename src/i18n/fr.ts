import { en } from "./en";

export const fr = {
  languageName: "Français",
  meta: {
    title: "Juan Simón Téllez | AI Software Developer",
    description: "Je transforme des problèmes concrets en produits web et en systèmes d'IA."
  },
  nav: {
    label: "Navigation principale",
    language: "Langue du site",
    home: "Accueil",
    projects: "Projets",
    about: "À propos",
    contact: "Contact"
  },
  hero: {
    role: "AI Software Developer & Problem Solver",
    line: "Je transforme des problèmes concrets en produits web et en systèmes d'IA.",
    primary: "Discutons",
    secondary: "Voir le CV"
  },
  diagram: {
    problem: "Problème",
    architecture: "Architecture",
    ai: "IA",
    web: "Web",
    solution: "Solution"
  },
  projects: {
    inDevelopment: "En développement",
    onmo: {
      name: en.projects.onmo.name,
      label: "Projet professionnel, 2026",
      description: "La page de présentation d’un service de jeu en streaming. Elle présente le produit, ses jeux et sa manette et guide les visiteurs jusqu’à l’achat.",
      alt: "Page de présentation d’ONMO+ montrant un joueur qui utilise une manette pour jouer sur son téléphone.",
      stack: en.projects.onmo.stack,
      link: "Visiter ONMO+"
    },
    setrace: {
      name: en.projects.setrace.name,
      label: "Mon système principal",
      description: "Mon carnet d’entraînement personnel. J’y consigne mes séances quotidiennes série par série, avec les séries dégressives et les temps de repos. Des graphiques me permettent de suivre mes progrès en force et en performance. Il fonctionne aussi hors ligne.",
      alt: "Écrans de Setrace montrant la liste des exercices, le journal d’entraînement quotidien et le suivi des progrès.",
      stack: en.projects.setrace.stack,
      link: "Ouvrir Setrace"
    },
    uttrio: {
      name: en.projects.uttrio.name,
      description: "Mon application de finances personnelles. L’objectif est d’envoyer un message vocal sur WhatsApp pour que la dépense soit enregistrée dans sa catégorie.",
      stack: en.projects.uttrio.stack
    },
    numa: {
      name: en.projects.numa.name,
      description: "Des notes et des rappels classés par thème et sous-thème. L’objectif est de les enregistrer en envoyant un message vocal sur WhatsApp.",
      stack: en.projects.numa.stack
    }
  },
  about: {
    title: "À propos de moi",
    subtitle: "Développeur full stack | Designer UX | Autodidacte",
    bio: "J’ai commencé à explorer le développement logiciel sans suivre de parcours précis. J’ai consacré une grande partie de mon temps au développement web, à résoudre des problèmes de conception, à ajouter des fonctionnalités et à améliorer l’expérience des utilisateurs. J’ai surtout appris en autodidacte, grâce à une pratique régulière et à des ressources en ligne. Aujourd’hui encore, j’ai la même envie de progresser et d’approfondir mes connaissances."
  },
  contact: {
    cta: "Et si on travaillait ensemble ?",
    whatsapp: "Discuter sur WhatsApp",
    message: "Bonjour, j’ai vu votre portfolio et j’aimerais échanger avec vous.",
    email: "Adresse e-mail",
    phone: "Numéro de téléphone",
    links: "Liens externes"
  }
} satisfies typeof en;
