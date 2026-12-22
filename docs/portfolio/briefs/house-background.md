---
tags: [brief]
fecha: 2026-12-22
rama: opus-review
estado: publicado
---

# Brief: the house behind the page, and the ONMO+ link

Written by Claude (architect). Built by ChatGPT (Codex) on `opus-review`, on top of its uncommitted changes. Juan approved the look and the rhythm in a prototype.

**Prototype (read it first, do not edit it):** `C:\dev\portfolio-background-hallways\bg-tour.js`. Only its `halls` mode was approved. Port the drawing, camera keys, timings, colours and opacities as they are. If this brief and the prototype disagree, the brief wins.

## Result

A fixed canvas behind the whole page draws a house in thin lines. Scrolling walks the camera through it: Home, Projects, About, Contact, each a room, with an empty stretch of page (a hallway) before each section so the room is seen first. The hero's line story floats inside the Home room. The page ends with the finished house from above.

## 1. Shared shapes

Move `src/features/hero/lineShapes.ts` to `src/lib/lineShapes.ts` with `git mv`. Update the import in `LineStory.tsx`. The house uses these shapes; do not port the prototype's copy.

## 2. The scene: `src/features/house/houseScene.ts`

Export `startHouse(canvas, { rooms, captions, still })`, which returns a cleanup function. Typed TypeScript, no React, no new dependency.

Port from the prototype: vector helpers, `keyed`, `ROOMS`, `DOORS`, `ITEMS`, `walls`, `measure`, `render`, the vignette and the scroll spring. Leave out: `MODES`, `mode`, the button bar, `above`, `doors`, `pageFx`, `labels`, `SNAP`, the injected CSS and `history.replaceState`.

Changes from the prototype:

- **Hallways are no longer inside the sections.** Each section's top is now its real content, so `arrive(top) = top - h * 1.05` and `hall()` goes away. Everything else in `measure` stays.
- **Viewport.** `h` is `document.documentElement.clientHeight`, also in `MAX`. The drawing size is `canvas.clientWidth/clientHeight`.
- **Resizing.** Reset the canvas bitmap and vignette only when its client size really changed. A `ResizeObserver` on `document.body` and on the canvas calls `measure`. On phones the browser bar shows and hides during a swipe: that must not clear or jump the scene.
- **Text.** `rooms` (four names) and `captions` (three) arrive translated. No canvas text under 14px: `Math.max(14, …)` in `label`.
- **Colours.** Read `--bg`, `--text` and `--accent` once with `getComputedStyle` and turn them into the `r,g,b` strings the drawing needs. No hex in this file.
- **Cost.** When the scroll spring and the camera have settled and the final house is not showing (`end === 0`), draw every second frame. Any scroll goes back to every frame. Do not query the DOM or measure layout inside a frame, except `scrollY`. Stop while `document.hidden`; resume without a time jump.
- **`still` (reduced motion).** Draw one frame at progress 0 and redraw only on resize. No scroll listener, no loop: the background does not react to scrolling.

## 3. The component: `src/features/house/House.tsx` and `House.module.css`

- `House`: `<canvas aria-hidden="true">`, starts the scene in an effect and returns its cleanup. Restart when the language or reduced motion changes. `still` is `useMotionScale() === 0`. Room names are `t.nav.home/projects/about/contact`; captions are `t.line`.
- Canvas CSS: `position: fixed; inset: 0; width: 100%; height: 100lvh; z-index: -3; pointer-events: none`. It must sit below the gold thread, whose layers use `-1` and `-2` and share the root stacking context on touch.
- `Hallway({ to })`, exported from the same folder in its own file: an `aria-hidden` `<div>` with a centred label at the bottom. Height `calc(var(--story-height) * 1.2)`, or `2.3` before Projects. Label `--type-small`, `--muted`, `padding-bottom: calc(var(--story-height) * .06)`. Text: `` `${t.house.next} · ${t.nav[to]}` ``, and `t.house.last` for Contact.
- After Contact, an empty space of `calc(var(--story-height) * .8)` where the finished house is seen.
- With `prefers-reduced-motion: reduce`, hallways and the final space are `display: none`.

`src/App.tsx`: `<House />` before `<main>`, and the hallways inside `<main>` as siblings between the sections, never inside a section. That way `#projects`, `#about` and `#contact` land on their title, from the menu and when the link is opened directly.

i18n, all four files: `house: { next, last }`. en "Next room" / "Last room"; es "Siguiente habitación" / "Última habitación"; fr "Pièce suivante" / "Dernière pièce"; it "Prossima stanza" / "Ultima stanza".

## 4. Hero

The line story now lives in the Home room. In `Hero.tsx` keep the `styles.drawing` div, which holds the layout, and render `<LineStory />` inside it only with reduced motion (`useMotionScale() === 0`, not the `false` variant, which is also 0 on touch). `LineStory.tsx` then only ever draws the still web product: delete its loop, pointer, glow, entrance and observer code, and the caption transition.

## 5. Glass

- `tokens.css`: `--surface: rgb(21 24 29 / .58)`, plus `--glass-navy: rgb(15 27 48 / .62)`, `--glass-brown: rgb(38 21 12 / .62)`, `--glass-warm: rgb(107 52 18 / .45)`.
- Check every use of `--surface`. Something that must cover what is behind it (a menu, the nav) keeps a solid colour.
- `ProjectSection.module.css`: `.onmo` and `.setrace` use the glass tokens. Under `@media (pointer: coarse)`, **at any width**, both keep today's solid backgrounds: the picture fades there are painted with the solid colour and would leave a seam.
- Remove `.heading span { background: var(--bg) }` and its comment, and the `<span>` if nothing else needs it.
- `ProjectDeck.tsx`: a covered glass card must not show through the one on top. While `scaleCards` is true, the opacity of the first card's surface goes from 1 to 0 as `secondCover` goes from .35 to .8, and the second's follows `thirdCover`. Otherwise it is 1. Keep the scale and shade.

## 6. ONMO+

`projects.data.ts`: `href: "https://onmoplus.com"`. New texts, only these two keys:

`projects.onmo.description`
- en: "I built a landing page for this cloud gaming service. It was live for more than 6 months, presenting the product, its games and its controller, and leading visitors to buy."
- es: "Hice una landing page para este servicio de juegos en la nube. Estuvo más de 6 meses en producción, presentando el producto, sus juegos y su mando, y llevando a los visitantes a comprar."
- fr: "J’ai créé une landing page pour ce service de jeux en cloud. Elle est restée en ligne plus de 6 mois : elle présentait le produit, ses jeux et sa manette, et menait les visiteurs à l’achat."
- it: "Ho realizzato una landing page per questo servizio di giochi in cloud. È rimasta online per più di 6 mesi, presentando il prodotto, i giochi e il controller e portando i visitatori all’acquisto."

`about.onmo`
- en: "Building systems. At ONMO+, I built a landing page that sold the service for more than 6 months in production."
- es: "Construyendo sistemas. En ONMO+ hice una landing page que vendió el servicio durante más de 6 meses en producción."
- fr: "À construire des systèmes. Chez ONMO+, j’ai réalisé une landing page qui a vendu le service pendant plus de 6 mois en production."
- it: "A costruire sistemi. In ONMO+ ho realizzato una landing page che ha venduto il servizio per più di 6 mesi in produzione."

## Out of scope

`docs/`, `README.md`, the CV, the Setrace picture, `StoryThread.tsx` and `geometry.ts`. No commit, push or branch change. If something here cannot work as written, stop and report it.

## Done when

- `npm run lint` and `npm run build` pass.
- `git grep -nE "#[0-9a-fA-F]{6}" -- src` lists only `tokens.css`.
- `git grep -n "cloud-gaming-seven" -- src` finds nothing.
- Report: files changed, what you ran, what you could not check.

## Follow-up after the first look (only `houseScene.ts`)

1. **Story cut off on phones.** The camera drifts to x = .5 at `hOut`, which pushes the drawing and its caption past the left edge. When the drawing width is under 600, that key uses x = 0. Wider screens keep .5. `measure` must run again when the width crosses 600.
2. **Room names over the story.** While the line story is visible, the room names on the floor fade out by the same amount (`1 - visible`), so "About" no longer crosses the drawing. Compute that visibility once and share it.
3. **Finished house touches the edge on phones.** Under 600 the final distance factor goes from 1.3 to 1.6.
## Second follow-up (only `houseScene.ts`)

On phones the story is still cut off on the left. The curve at `hOut` already leans towards the next key's `look` (x = -6), so the view overshoots to the right before it. When `narrow`, insert one more key in `route` at `lerp(hIn, hOut, .92)`, with position `[0, 1.7, -9.9]` and look `[0, 1.5, -6]`, between the `hIn` and `hOut` keys. Wider screens keep the same route.
## Third follow-up (only `houseScene.ts`)

The Spanish Setrace caption is wider than a 320px phone. In `label`, the largest text size is 16px instead of 22px when the drawing width is under 600.