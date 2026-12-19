---
tags: [decision, animacion]
---

# Animaciones

## Principios

- **Una animación fuerte por sección**, no diez débiles.
- Solo `transform` y `opacity`. 200ms para hover y toque; 500–700ms para apariciones, una sola vez.
- Toda animación tiene versión de movimiento reducido con el estado final.
- En pantallas táctiles no hay movimiento ligado al scroll con JS ([[lecciones/Temblor en móviles|Temblor en móviles]]).

## Animaciones del sitio

| Dónde | Qué hace | Código |
| --- | --- | --- |
| Hero, entrada | El nombre sube desde una máscara, una vez, en menos de 1s. | `features/hero/Hero.tsx` |
| Hero, la línea | Una línea dorada pasa de enredo a página web y luego a Setrace (logo real + pantalla "Today"). | `features/hero/LineStory.tsx`, `lineShapes.ts` |
| Hilo dorado | Una línea recorre la página por capítulos (Idea, Build, Person, Letter); el contenido entra en x y diagonal según el scroll. | `features/story/`, `lib/useScrollDrift.ts` |
| Proyectos | Mazo de tarjetas con pausa de lectura. | `features/projects/ProjectDeck.tsx` |
| Contacto | La carta se dobla y vuela al enviar. | `features/contact/` |
| 404 | La línea escribe 404 y se rompe. | `features/not-found/` |

Briefs: [[briefs/story-thread|Hilo dorado]], [[briefs/story-motion|Movimiento del hilo]].

## Detalles técnicos que importan

- Cada trazo de los dibujos de la línea usa al menos 14 puntos ([[lecciones/Puntos poligonales|Puntos poligonales]]).
- El contorno del teléfono de Setrace va al final para que sea el que cede puntos.
- `geometry.ts` escala sus medidas con el tamaño de letra raíz.

## Pendiente

- Animación para la sección de proyectos: Juan buscará una referencia y se intentará replicar.
- Vistas previas de proyectos: grabaciones reales de 5–8s (no video con IA).
