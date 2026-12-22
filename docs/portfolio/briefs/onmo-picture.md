---
tags: [brief]
fecha: 2026-12-21
rama: opus-review
estado: publicado
---

# Brief: ONMO+ picture text

Written by Claude (architect). Built by ChatGPT (Codex).

## Goal

`public/imgs/onmo-card.webp` now shows screens of the new ONMO+ site: a desktop page with the game library, a page about the controller, and the same site on a phone. It keeps its name and size (1840 x 1000), so no layout change is needed. The alt text still describes the old photo.

## Steps

Change only `projects.onmo.alt` in the four language files:

| File | Text |
| --- | --- |
| `src/i18n/en.ts` | ONMO+ website on a desktop and a phone, showing its game library and controller. |
| `src/i18n/es.ts` | Sitio web de ONMO+ en un ordenador y un teléfono, con su catálogo de juegos y su mando. |
| `src/i18n/fr.ts` | Site web d’ONMO+ sur un ordinateur et un téléphone, avec son catalogue de jeux et sa manette. |
| `src/i18n/it.ts` | Sito web di ONMO+ su un computer e un telefono, con il catalogo di giochi e il controller. |

Out of scope: the link, the name, the description, the stack, CSS and the picture itself. No commit, push or branch change.

## Done when

`npm run lint` and `npm run build` pass, and the diff in `src/i18n` is four lines.