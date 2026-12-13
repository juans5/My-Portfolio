# Brief: "The gold thread", a storytelling scroll

Written by Claude (architect). Built by ChatGPT (Codex) on branch `story-thread`. Claude reviews before merge.

## Idea

The whole site tells one story with one visual element: **a single thin gold line**.
It is the hero's converging gold lines, continued down the page. As the visitor scrolls, the line draws itself through the site and connects four chapters:

| Chapter | Section | What the line does |
| --- | --- | --- |
| 01 · Idea | Hero | Several faint lines converge into one bright point beside the name. The point pulses softly once. |
| 02 · Build | Projects | The point drops and becomes the thread. It runs down the left edge beside the card deck. |
| 03 · Person | About | The thread passes behind the bento grid; the card nearest to it gets a faint gold edge as the line reaches it. |
| 04 · Letter | Contact | The thread ends by drawing the outline of the envelope / letter form, so the story ends with "write me". |

Minimal: one line, one accent, no particles, no 3D, no extra colors. The motion is driven by scroll position, so the visitor controls the pace.

## Hero (the part the owner cares about most)

- Keep the current layout and text. Do not change copy.
- Replace or refine the existing background lines into a **convergence**: 5–7 hairlines (1px, gold at 10–25% opacity) that slowly drift and meet at one point near the name. On load they draw in (stroke-dashoffset) within ~1.2s, after the name entrance.
- The meeting point is a small gold dot (6–8px) with a soft glow. It breathes very slowly (opacity 0.7 → 1, 4s loop).
- Mouse (desktop only): the lines bend a few pixels toward the pointer, smoothed (spring), max ±12px. No effect on touch.
- Add a small chapter label "01 — Idea" (muted, small caps) top-left of the hero content. Each section gets its label: "02 — Build", "03 — Person", "04 — Letter". Translate the labels in en, es, fr, it.
- Scroll cue at the bottom of the hero: the dot slides down a short vertical line, loops every 2.5s; hidden after the user scrolls.

## The thread (rest of the site)

- One SVG path in an absolutely positioned layer behind the content, full page height, recalculated on resize (ResizeObserver on the main content).
- Drawn with framer-motion `useScroll` + `pathLength` tied to page progress, slightly ahead of the viewport center so the "pen tip" is always visible.
- The pen tip is the same gold dot from the hero.
- At each chapter label, a small node (ring) lights up when the tip passes it.
- On phones (< 720px) the thread is a straight line near the left edge (8–12px from it), never over text. It must not create horizontal scroll and must not cover tap targets (pointer-events: none).
- Contact: when the tip reaches the letter form, the form's border draws in gold (stroke around its rectangle), then the thread ends.

## Rules

- Stack stays: React 19, TypeScript, CSS Modules, framer-motion. No new dependencies.
- Animate only `transform`, `opacity`, and SVG stroke properties. Target 60fps on a mid phone; no layout reads inside scroll handlers (use framer-motion values).
- `prefers-reduced-motion: reduce`: show the finished state: the full thread drawn statically, dot visible, no drift, no breathing, no scroll cue.
- Colors only from `src/styles/tokens.css` (`--accent` for the line).
- Do not change the project deck behavior, the contact letter animation, or api/.
- New code lives in `src/features/story/` (the thread layer, chapter label component). The hero lines stay in `src/features/hero/`. A feature never imports another feature: shared pieces go to `src/components/`.
- Keyboard focus and screen readers: the thread and lines are `aria-hidden`. Chapter labels are real text (not in headings' accessible names).

## Done when

- `npm run build` and `npm run lint` pass.
- Checked in Chrome at 320, 390, 768 and 1440px wide, in all four languages: no horizontal scroll, thread never over text, all buttons clickable.
- Checked with reduced motion on.
- Report: what you changed per file, screenshots you looked at, and anything not verified.
