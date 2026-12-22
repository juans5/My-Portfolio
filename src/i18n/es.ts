import { en } from "./en";

export const es = {
  chapters: ["Idea","Construcción","Persona","Carta"],
  languageName: "Español",
  meta: {
    title: "Juan Simón Téllez | Senior AI Software Developer · LLM Workflows",
    description: "Convierto problemas reales en productos web y sistemas con IA."
  },
  nav: {
    label: "Navegación principal",
    language: "Idioma del sitio",
    home: "Inicio",
    projects: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto"
  },
  house: { next: "Siguiente habitación", last: "Última habitación" },
  hero: {
    role: "Senior AI Software Developer · LLM Workflows",
    line: "Convierto problemas reales en productos web y sistemas con IA.",
    primary: "Hablemos",
    secondary: "Ver CV"
  },
  notFound: {
    label: "Error 404",
    title: "Perdiste el hilo.",
    line: "Esta página no existe o cambió de lugar. El resto de la historia sigue aquí.",
    home: "Volver al inicio",
    projects: "Ver mis proyectos"
  },
  line: ["Un problema real", "Un producto web", "Setrace, mi registro de entrenamiento"],
  projects: {
    inDevelopment: "En desarrollo",
    onmo: {
      name: en.projects.onmo.name,
      label: "Trabajo profesional, 2026",
      description: "Hice una landing page para este servicio de juegos en la nube. Estuvo más de 6 meses en producción, presentando el producto, sus juegos y su mando, y llevando a los visitantes a comprar.",
      alt: "Sitio web de ONMO+ en un ordenador y un teléfono, con su catálogo de juegos y su mando.",
      stack: en.projects.onmo.stack,
      link: "Visitar ONMO+"
    },
    setrace: {
      name: en.projects.setrace.name,
      label: "Mi sistema principal",
      description: "Mi aplicación personal de seguimiento del entrenamiento. Registro mis entrenamientos diarios serie por serie, incluidas las series descendentes y los tiempos de descanso, y veo en gráficos cómo mejoran mi fuerza y mi rendimiento. También funciona sin conexión.",
      alt: "Pantallas de Setrace con la lista de ejercicios, el registro diario de entrenamiento y la vista de progreso.",
      stack: en.projects.setrace.stack,
      link: "Abrir Setrace"
    },
    uttrio: {
      name: en.projects.uttrio.name,
      description: "Mi gestor de finanzas personales. El objetivo es enviar un mensaje de voz por WhatsApp y que el gasto se guarde en su categoría.",
      stack: en.projects.uttrio.stack
    },
    numa: {
      name: en.projects.numa.name,
      description: "Notas y recordatorios organizados por temas y subtemas. El objetivo es guardarlos con un mensaje de voz por WhatsApp.",
      stack: en.projects.numa.stack
    }
  },
  about: {
    eyebrow: "Sobre mí",
    title: "Un poco sobre mí.",
    role: "Desarrollador senior de software con IA · Flujos con LLM",
    bio: "Me dedico sobre todo a crear soluciones para problemas que encuentro en mi propia vida diaria. Muchos de esos sistemas empiezan ayudándome a mí y terminan siendo útiles también para otras personas. Diseño la arquitectura, escribo el código con herramientas de IA y me hago responsable de cada decisión.",
    time: "Hora local en Bogotá",
    experience: "Experiencia",
    years: "3+ años",
    onmo: "Construyendo sistemas. En ONMO+ hice una landing page que vendió el servicio durante más de 6 meses en producción.",
    building: "Construyendo ahora",
    inUse: "En uso diario",
    inDevelopment: "En desarrollo",
    stack: "Mis herramientas",
    howLabel: "Cómo trabajo",
    steps: ["Encontrar un problema en mi día a día", "Imaginar una solución", "Diseñar la arquitectura o aprender a hacerlo", "Construirla", "Probarla", "Llegar a un MVP"]
  },
  contact: {
    eyebrow: "Contacto",
    title: "Escríbeme una carta.",
    email: "Correo",
    copy: "Copiar dirección",
    copied: "¡Copiado!",
    whatsapp: "Escríbeme",
    whatsappMessage: "Hola, vi tu portafolio y me gustaría hablar.",
    linkedin: "Conectar",
    github: "Ver mi código",
    cv: "Descargar",
    dear: "Querido Juan:",
    name: "Me llamo",
    message: "y me gustaría hablar sobre",
    reply: "Puedes responderme a",
    send: "Sellar y enviar",
    sending: "Sellando…",
    sent: "Carta enviada.",
    thanks: "Gracias, {name}. Te responderé a {email}.",
    error: "No se pudo enviar la carta. Inténtalo de nuevo o escríbeme a {email}."
  }
} satisfies typeof en;
