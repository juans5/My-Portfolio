---
tags: [brief]
fecha: 2026-12-21
rama: opus-review
estado: publicado
---

# Brief: content stays still on touch screens

Written by Claude (architect). Built by ChatGPT (Codex) after `opus-review.md`, on the same branch. Read `docs/portfolio/lecciones/Temblor en móviles.md` first.

## Goal

On touch screens the browser scrolls on another thread, so elements moved by JS arrive a frame late and shake. The project deck is already still there. The About cards and steps, the Contact tiles and letter, the "Projects" title and the hero text still move. Juan approved making them still. Mouse screens must not change at all.

## Steps

1. `src/lib/useScrollDrift.ts`: remove the `onTouch` option from `Drift` and from `useScrollDrift`, which now always calls `useMotionScale(false)`. Keep `useMotionScale(onTouch = true)` as it is.
2. `src/features/projects/ProjectDeck.tsx`: remove `onTouch: false` from the `useScrollDrift` call. Nothing else.
3. `src/features/hero/Hero.tsx`: `useMotionScale()` becomes `useMotionScale(false)`.

Do not touch `StoryThread.tsx`: its `useMotionScale()` detects reduced motion and must keep the default. The gold thread keeps drawing on touch.

## Edge cases

- A device with a mouse and a narrow window keeps the motion at half distance.
- On touch, the letter is at full opacity from the start: `useScrollDrift` already returns 1 when the scale is 0.
- Switching between touch and mouse emulation without reloading must settle elements in place.

## Out of scope

Everything else, including `docs/`, `README.md`, CSS and copy. No commit, push or branch change.

## Done when

- `npm run lint` and `npm run build` pass.
- `git grep -n onTouch -- src` lists only `useMotionScale` in `useScrollDrift.ts`.
- Report: files changed, what you ran, what you could not check.
