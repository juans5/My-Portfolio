import { en } from "./en";

export const it = {
  chapters: ["Idea","Costruzione","Persona","Lettera"],
  languageName: "Italiano",
  meta: {
    title: "Juan Simón Téllez | Senior AI Software Developer · LLM Workflows",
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
  house: { next: "Prossima stanza", last: "Ultima stanza" },
  hero: {
    role: "Senior AI Software Developer · LLM Workflows",
    line: "Trasformo problemi reali in prodotti web e sistemi di IA.",
    primary: "Parliamone",
    secondary: "Vedi il CV"
  },
  notFound: {
    label: "Errore 404",
    title: "Hai perso il filo.",
    line: "Questa pagina non esiste o è stata spostata. Il resto della storia è ancora qui.",
    home: "Torna all'inizio",
    projects: "Vedi i miei progetti"
  },
  line: ["Un problema reale", "Un prodotto web", "Setrace, il mio diario di allenamento"],
  projects: {
    inDevelopment: "In sviluppo",
    onmo: {
      name: en.projects.onmo.name,
      label: "Progetto professionale, 2026",
      description: "Ho realizzato una landing page per questo servizio di giochi in cloud. È rimasta online per più di 6 mesi, presentando il prodotto, i giochi e il controller e portando i visitatori all’acquisto.",
      alt: "Sito web di ONMO+ su un computer e un telefono, con il catalogo di giochi e il controller.",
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
    eyebrow: "Chi sono",
    title: "Un po’ di me.",
    role: "Sviluppatore software IA senior · Workflow LLM",
    bio: "Creo soprattutto soluzioni ai problemi che incontro nella mia vita quotidiana. Molti di questi sistemi nascono per aiutare me e finiscono per essere utili anche ad altre persone. Progetto l’architettura, scrivo il codice con strumenti di IA e resto responsabile di ogni decisione.",
    time: "Ora locale a Bogotá",
    experience: "Esperienza",
    years: "3+ anni",
    onmo: "A costruire sistemi. In ONMO+ ho realizzato una landing page che ha venduto il servizio per più di 6 mesi in produzione.",
    building: "In costruzione",
    inUse: "In uso ogni giorno",
    inDevelopment: "In sviluppo",
    stack: "I miei strumenti",
    howLabel: "Come lavoro",
    steps: ["Trovare un problema nella mia vita quotidiana", "Immaginare una soluzione", "Progettare l’architettura o imparare a farlo", "Costruirla", "Testarla", "Arrivare a un MVP"]
  },
  contact: {
    eyebrow: "Contatti",
    title: "Scrivimi una lettera.",
    email: "Email",
    copy: "Copia indirizzo",
    copied: "Copiato!",
    whatsapp: "Scrivimi",
    whatsappMessage: "Ciao, ho visto il tuo portfolio e vorrei parlarne.",
    linkedin: "Collegati",
    github: "Vedi il mio codice",
    cv: "Scarica",
    dear: "Caro Juan,",
    name: "Mi chiamo",
    message: "e vorrei parlare di",
    reply: "Puoi rispondermi a",
    send: "Sigilla e invia",
    sending: "Sigillo…",
    sent: "Lettera inviata.",
    thanks: "Grazie, {name}. Ti risponderò a {email}.",
    error: "Non è stato possibile inviare la lettera. Riprova o scrivimi a {email}."
  }
} satisfies typeof en;
