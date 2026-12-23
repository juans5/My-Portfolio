---
tags: [brief]
fecha: 2026-12-22
rama: fast-scroll-overlap
estado: publicado
---

# Brief: nothing left behind on a fast scroll

Written by Claude (architect). Built by ChatGPT (Codex). Touch only `src/features/house/houseScene.ts` and `src/features/house/House.module.css`.

## Goal

The background follows the scroll through a spring, so it is up to a second late. On a fast scroll up, the hero name is already back while the gold drawing is still lit behind it. The same happens in Contact with the final house and its "JS". The camera must keep its soft movement exactly as it is. What must stop is showing things that belong to a place the page has already left.

Rule: the camera follows the late position (`p`). Anything that belongs to one part of the page is visible only if both the late position and the real position say so.

## Steps in `houseScene.ts`

1. `tick`: also give `render` the real position `clamp01(target / route.max)` and how far behind it is, in pixels: `Math.abs(target - scroll)`. The still call passes 0 for both.
2. `render`: keep `end` (from `p`) for everything about the camera, the projection and `on`. Do not change the spring, the easing constants or the route keys.
3. Dimming at the top: the first `globalAlpha` uses `Math.min(p, real)` instead of `p`, so the background is already dim when the hero is back.
4. Story: put the fade formula in one small local function and use `visible = Math.min(fade(p), fade(real))`. The shape progress `m` still uses `p`.
5. Final house: `arrived = Math.min(end, <same smoothstep with real>)`. Use `arrived`, not `end`, for the roofs, the courtyard lid, the final room names and the initials (`drawInitials`, including the condition that calls it). Pass it to `drawRooms` as its own parameter.
6. `calm = 1 - smoothstep(height * .15, height * .6, behind)`. Multiply by it the opacity of the room names (together with `1 - visible`) and of the panel labels "ONMO+" and "Setrace". Not the story caption.
7. Phones (`route.narrow`): do not draw the room names of the opening map, because they sit behind the hero text. The final names stay. So the names' `Math.max(1 - built, ...)` uses 0 in place of `1 - built` when narrow.

## Step in `House.module.css`

8. Below 600px, `.finish` is `calc(var(--story-height) * 1.15)`: more room at the end of the page, so the letter has left before the house is complete. Put it before the reduced motion block, which must still win.

## Edge cases

- Fast scroll down past the story: it must also be gone when Projects is on screen. The minimum of both positions covers it.
- With the page at rest, `p` equals `real` and `behind` is 0, so desktop must look exactly as before.
- Reduced motion keeps its single still frame.

## Out of scope

Everything else, including `docs/`, `README.md`, copy, the camera route and new dependencies. No commit, push or branch change.

## Done when

- `npm run lint` and `npm run build` pass.
- Report: files changed, what you ran, what you could not check.
