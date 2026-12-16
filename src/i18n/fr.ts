import { en } from "./en";

export const fr = {
  chapters: ["Idée","Construction","Personne","Lettre"],
  languageName: "Français",
  meta: {
    title: "Juan Simón Téllez | Senior AI Software Developer · LLM Workflows",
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
    role: "Senior AI Software Developer · LLM Workflows",
    line: "Je transforme des problèmes concrets en produits web et en systèmes d'IA.",
    primary: "Discutons",
    secondary: "Voir le CV"
  },
  notFound: {
    label: "Erreur 404",
    title: "Vous avez perdu le fil.",
    line: "Cette page n'existe pas ou a changé d'adresse. Le reste de l'histoire est toujours là.",
    home: "Revenir au début",
    projects: "Voir mes projets"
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
    eyebrow: "À propos",
    title: "Un peu sur moi.",
    role: "Développeur logiciel IA senior · Workflows LLM",
    bio: "Je crée surtout des solutions aux problèmes que je rencontre dans ma propre vie quotidienne. Beaucoup de ces systèmes commencent par m’aider et finissent par être utiles à d’autres personnes. Je conçois l’architecture, j’écris le code avec des outils d’IA et je reste responsable de chaque décision.",
    time: "Heure locale à Bogotá",
    experience: "Expérience",
    years: "3+ ans",
    onmo: "À construire des systèmes. Chez ONMO+, j’ai réalisé la landing page qui est aujourd’hui la principale porte d’entrée pour vendre le service.",
    building: "En construction",
    inUse: "Utilisé chaque jour",
    inDevelopment: "En développement",
    stack: "Mes outils",
    howLabel: "Ma méthode",
    steps: ["Repérer un problème dans mon quotidien", "Imaginer une solution", "Concevoir l’architecture ou apprendre à le faire", "Développer la solution", "La tester", "Aboutir à un MVP"]
  },
  contact: {
    eyebrow: "Contact",
    title: "Écrivez-moi une lettre.",
    email: "E-mail",
    copy: "Copier l’adresse",
    copied: "Copié !",
    whatsapp: "Discuter",
    whatsappMessage: "Bonjour, j’ai vu votre portfolio et j’aimerais en parler.",
    linkedin: "Se connecter",
    github: "Voir mon code",
    cv: "Télécharger",
    dear: "Cher Juan,",
    name: "Je m’appelle",
    message: "et j’aimerais parler de",
    reply: "Vous pouvez me répondre à",
    send: "Cacheter et envoyer",
    sending: "Cachetage…",
    sent: "Lettre envoyée.",
    thanks: "Merci, {name}. Je vous répondrai à {email}.",
    error: "La lettre n’a pas pu être envoyée. Réessayez ou écrivez-moi à {email}."
  }
} satisfies typeof en;
