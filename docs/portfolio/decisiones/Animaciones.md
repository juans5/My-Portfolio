---
tags: [decision, animacion]
---

# Animaciones

## Principios

- **Una animación fuerte por sección**, no diez débiles.
- Solo `transform` y `opacity`. 200ms para hover y toque; 500–700ms para apariciones, una sola vez.
- Toda animación tiene versión de movimiento reducido con el estado final.
- En pantallas táctiles, nada grande se mueve con JS ligado al scroll ([[lecciones/Temblor en móviles|Temblor en móviles]]).
- Las animaciones infinitas se pausan fuera de pantalla ([[lecciones/Animaciones fuera de pantalla|Animaciones fuera de pantalla]]).

## Animaciones del sitio

| Dónde | Qué hace | Código |
| --- | --- | --- |
| Hero, entrada | El nombre sube desde una máscara, una vez, en menos de 1s. | `features/hero/Hero.tsx` |
| Fondo, la casa | La cámara recorre una habitación por sección. En Home, una línea dorada pasa de enredo a página web y luego a Setrace. | `features/house/`, `lib/lineShapes.ts` |
| Hilo dorado | Una línea recorre la página por capítulos (Idea, Build, Person, Letter); el contenido entra en x y diagonal según el scroll. | `features/story/`, `lib/useScrollDrift.ts` |
| Proyectos | Mazo de tarjetas con pausa de lectura. | `features/projects/ProjectDeck.tsx` |
| Contacto | La carta se dobla y vuela al enviar. | `features/contact/` |
| 404 | La línea escribe 404 y se rompe. | `features/not-found/` |

Briefs: [[briefs/story-thread|Hilo dorado]], [[briefs/story-motion|Movimiento del hilo]].

## Detalles técnicos que importan

- Cada trazo de los dibujos de la línea usa al menos 14 puntos ([[lecciones/Puntos poligonales|Puntos poligonales]]).
- El contorno del teléfono de Setrace va al final para que sea el que cede puntos.
- `geometry.ts` escala sus medidas con el tamaño de letra raíz.

## Fondo: la casa (construido el 2026-12-22)

- **Idea elegida por Juan:** detrás del sitio se recorre una casa de líneas; cada sección es una habitación y hay un pasillo antes de cada una para verla.
- **Final:** después de Contact se ve la casa completa con techos de vidrio y "JS" en el patio.
- **Historia del hero:** el enredo que se vuelve web y luego Setrace vive en la habitación Home y avanza con el scroll.
- **Textos** en inglés por defecto; siguen el idioma que elija el visitante.
- **Los pasillos van entre las secciones, nunca dentro:** así el menú y los enlaces directos llegan al título.
- **Movimiento reducido:** plano quieto, sin pasillos. **Táctil:** tarjetas de proyecto opacas.
- **Costo:** con la página quieta se dibuja uno de cada dos cuadros. No se mide la página dentro de un cuadro.
- **Descartado:** luces, humo y hojas; pasillos que se repiten; un foco de color al final; desenfoque en las tarjetas (hacía pesado el scroll).
- Brief: [[briefs/house-background|La casa de fondo]].

## Pendiente

- Animación para la sección de proyectos: Juan buscará una referencia y se intentará replicar.
- Vistas previas de proyectos: grabaciones reales de 5–8s (no video con IA).
