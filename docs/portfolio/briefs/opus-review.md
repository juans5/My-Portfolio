---
tags: [brief]
fecha: 2026-12-21
rama: opus-review
estado: publicado
---

# Brief: idle animations, readable text, one place for colors, search data

Written by Claude (architect). Built by ChatGPT (Codex). Read `docs/portfolio/reglas/AGENTS.md` and `docs/portfolio/lecciones/Lecciones.md` first.

## Goal

The site must look the same and do less work. Measured on the live site with the page still at the top: every looping CSS animation (clock, globe, tool rings, icon sheen, pulses) keeps running while off screen, and they cost about half of the work of each frame.

Every decision is made below. If something here cannot work as written, stop and say so instead of choosing another design.

## Do not touch

`api/`, `docs/`, `README.md`, `public/`, `package.json`, `src/features/hero/LineStory.tsx`, `src/features/story/` (except the one line in task 2), `src/features/projects/ProjectDeck.tsx`, `src/lib/useScrollDrift.ts`, and any visible copy in `src/i18n/`. No new dependencies. No commit, push or branch change.

## Task 1: pause loops off screen

Files: `src/App.tsx`, `src/styles/global.css`.

1. In `App`, add one `useEffect` with one `IntersectionObserver` (default options) that observes every `header[id], section[id]`. For each entry call `entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting)`. Disconnect on cleanup.
2. In `global.css`, add:
   `[data-offscreen] *, [data-offscreen] *::before, [data-offscreen] *::after { animation-play-state: paused !important; }`
3. One short comment at the effect saying why.

Edge cases: opening `/#contact` directly leaves the hero entrance paused until the visitor scrolls up, then it plays. That is wanted. With reduced motion there are no animations, so nothing changes.

## Task 2: no text under 14px

Set `font-size` to `var(--type-small)` in these places. Change nothing else in the rules.

| File | Selector | Now |
| --- | --- | --- |
| `Story.module.css` | `.chapter` (font shorthand, keep weight, `1rem` line height and family) | `.7rem` |
| `About.module.css` | `.ring span` | `0.8rem` |
| `About.module.css` | `.steps li::before` | `0.8rem` |
| `Contact.module.css` | `.quick small` (add it) | browser default, 13.3px |
| `Contact.module.css` | `.stamp` (font shorthand, keep `700` and family) | `0.7rem` |

Check that the tool labels in the rings do not overlap each other or "My stack" at 320, 375 and 1440 wide, and that the stamp text stays inside its dashed border. On phones the rings are scaled to 0.78 by an existing rule: leave that rule alone.

## Task 3: colors only in tokens.css

Add these to the palette in `src/styles/tokens.css` and use them. Same values, no visual change.

| Token | Value | Replaces |
| --- | --- | --- |
| `--line` | `#262A31` | local `--line` in `About.module.css` |
| `--live` | `#5BD68A` | `.build .live::before` |
| `--badge` | `#1F242C` | `.badge` background |
| `--ink` | `#16181C` | local `--ink` in `Contact.module.css` |
| `--ink-muted` | `#4F535A` | `.paper label` |
| `--ink-line` | `#9C968A` | field border |
| `--ink-danger` | `#A1281C` | `.error` |
| `--gold-ink` | `#8A630F` | local `--gold-ink` |
| `--envelope` | `#E3D9C4` | `.envelope div` |
| `--envelope-flap` | `#D4C7AB` | `.envelope div + div` |

`#F4F1EA` in `Contact.module.css` (twice) becomes `var(--text)`. Leave `#000` inside masks: it is opacity, not a color. Leave the `rgb(... / alpha)` values.

## Task 4: remove what nothing uses

- Delete `src/components/Reveal.tsx` (no imports).
- Delete these tokens after confirming with a search that nothing uses them: `--type-lead`, `--type-subtitle`, `--type-subheading`, `--type-heading-sm`, `--type-heading`, `--type-heading-lg`, `--type-title`, `--type-title-lg`, `--space-2-5`, `--space-16`, `--space-20`.

## Task 5: tell search engines who this is

File: `index.html` only.

1. `<link rel="canonical" href="https://my-portfolio-juans5.vercel.app/" />`
2. One `<script type="application/ld+json">` with a schema.org `ProfilePage` whose `mainEntity` is a `Person`: `name` "Juan Simón Téllez", `url` the canonical address, `sameAs` with `https://github.com/juans5` and `https://linkedin.com/in/juan-simon-developer`. Nothing else: no job title, no email, no phone.

## Done when

- `npm run lint` and `npm run build` pass.
- `git grep -nE "#[0-9A-Fa-f]{6}" -- src` lists only `tokens.css`.
- Report: files changed, what you ran, what you could not check.
