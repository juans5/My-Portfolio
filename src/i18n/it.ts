import { en } from "./en";

export const it = {
  languageName: "Italiano",
  meta: {
    title: "Juan Simón Téllez | AI Software Developer",
    description: "Trasformo problemi reali in prodotti web e sistemi di IA."
  },
  nav: {
    label: "Navigazione principale",
    language: "Lingua del sito",
    home: "Home",
    projects: "Progetti",
    about: "Chi sono",
    contact: "Contatti"
  },
  hero: {
    role: "AI Software Developer & Problem Solver",
    line: "Trasformo problemi reali in prodotti web e sistemi di IA.",
    primary: "Parliamone",
    secondary: "Vedi il CV"
  },
  diagram: {
    problem: "Problema",
    architecture: "Architettura",
    ai: "IA",
    web: "Web",
    solution: "Soluzione"
  },
  projects: {
    inDevelopment: "In sviluppo",
    onmo: {
      name: en.projects.onmo.name,
      label: "Progetto professionale, 2026",
      description: "La pagina di presentazione di un servizio di cloud gaming. Presenta il prodotto, i giochi e il controller e guida i visitatori all’acquisto.",
      alt: "Pagina di ONMO+ con un giocatore che usa un controller per giocare sul telefono.",
      stack: en.projects.onmo.stack,
      link: "Visita ONMO+"
    },
    setrace: {
      name: en.projects.setrace.name,
      label: "Il mio sistema principale",
      description: "Il mio diario di allenamento. Registro gli allenamenti quotidiani serie per serie, con i drop set e i tempi di recupero, e vedo nei grafici come migliorano la mia forza e le mie prestazioni. Funziona anche offline.",
      alt: "Schermate di Setrace con l’elenco degli esercizi, il diario di allenamento giornaliero e la vista dei progressi.",
      stack: en.projects.setrace.stack,
      link: "Apri Setrace"
    },
    uttrio: {
      name: en.projects.uttrio.name,
      description: "La mia app per gestire le finanze personali. L’obiettivo è inviare un messaggio vocale su WhatsApp e ritrovare la spesa nella sua categoria.",
      stack: en.projects.uttrio.stack
    },
    numa: {
      name: en.projects.numa.name,
      description: "Note e promemoria organizzati per argomenti e sottoargomenti. L’obiettivo è salvarli con un messaggio vocale su WhatsApp.",
      stack: en.projects.numa.stack
    }
  },
  about: {
    title: "Chi sono",
    subtitle: "Sviluppatore full stack | UX designer | Autodidatta",
    bio: "Ho iniziato a esplorare lo sviluppo software senza un percorso prestabilito. Ho dedicato gran parte del mio tempo allo sviluppo web, affrontando problemi di progettazione, aggiungendo funzionalità e curando sempre di più l’esperienza degli utenti. Ho imparato soprattutto da autodidatta, con la pratica costante e le risorse online. Continuo a studiare con la stessa voglia di crescere e approfondire le mie conoscenze."
  },
  contact: {
    cta: "Lavoriamo insieme?",
    whatsapp: "Parliamone su WhatsApp",
    message: "Ciao, ho visto il tuo portfolio e mi piacerebbe parlarne con te.",
    email: "Indirizzo email",
    phone: "Numero di telefono",
    links: "Collegamenti esterni"
  }
} satisfies typeof en;
