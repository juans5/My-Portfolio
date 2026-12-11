import { en } from "./en";

export const es = {
  languageName: "Español",
  meta: {
    title: "Juan Simón Téllez | AI Software Developer",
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
  hero: {
    role: "AI Software Developer & Problem Solver",
    line: "Convierto problemas reales en productos web y sistemas con IA.",
    primary: "Hablemos",
    secondary: "Ver CV"
  },
  diagram: {
    problem: "Problema",
    architecture: "Arquitectura",
    ai: "IA",
    web: "Web",
    solution: "Solución"
  },
  projects: {
    inDevelopment: "En desarrollo",
    onmo: {
      name: en.projects.onmo.name,
      label: "Trabajo profesional, 2026",
      description: "La página de presentación de un servicio de juego en la nube. Muestra el producto, sus juegos y su mando, y guía a los visitantes hasta la compra.",
      alt: "Página de ONMO+ con un jugador que usa un mando para jugar en un teléfono.",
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
    title: "Sobre mí",
    subtitle: "Desarrollador full stack | Diseñador UX | Autodidacta",
    bio: "Empecé a explorar el desarrollo de software sin un rumbo fijo. Dediqué gran parte de mi tiempo al desarrollo web, resolviendo retos de diseño, incorporando funcionalidades y cuidando cada vez más la experiencia de uso. He aprendido principalmente por mi cuenta, con práctica constante y recursos en línea. Sigo aprendiendo con las mismas ganas de crecer y profundizar en este campo."
  },
  contact: {
    cta: "¿Trabajamos juntos?",
    whatsapp: "Hablemos por WhatsApp",
    message: "Hola, vi tu portafolio y me gustaría hablar contigo.",
    email: "Correo electrónico",
    phone: "Número de teléfono",
    links: "Enlaces externos"
  }
} satisfies typeof en;
