# Brief: "The gold thread" in motion (v2)

Written by Claude (architect). Built by ChatGPT (Codex, gpt-6.3-astra) on branch `story-motion`. Claude reviews before merge.
Builds on v1 (`docs/portfolio/briefs/story-thread.md`, already live). Read it and the current code in `src/features/story/` first.

## What the owner said

"I like the storytelling, but I want it more animated. When you scroll, things should move not only up and down: also left and right, and in diagonals. Storytelling done like that feels more alive."

## Direction

Today the thread is a mostly vertical line and the content just scrolls. v2 makes the scroll feel like a **camera travelling across a drawing**: the thread winds across the page, and the content travels along with it, entering and leaving in **x and diagonals**, scrubbed by scroll (it moves forward and backward with the scroll, never a one-shot animation).

Still minimal: one gold line, the existing colors, no particles, no 3D scenes, no new fonts.

## 1. The thread winds

Replace the vertical route with a flowing serpentine path:

- Hero: the converge point beside the name.
- Hero â†’ Projects: a long **diagonal sweep down and to the right**, crossing behind the "Projects" title.
- Projects: runs down the **right** side of the deck (desktop), then near the end curves back.
- Projects â†’ About: a **diagonal sweep back to the left**, then **weaves between the bento cards** (through the gaps, never over text).
- About â†’ Contact: a wide S-curve across the page, ending by outlining the letter form (keep v1's ending).
- Curves are smooth cubic BÃ©ziers, no sharp corners. Recalculate from the real layout on resize (reuse `geometry.ts`).
- Phones (< 720px): smaller amplitude. The thread zig-zags gently between the left and right margins in the gaps between blocks, and only crosses the page in empty space between sections. Never over text or buttons.

## 2. Content moves with the thread (scroll-linked, x and diagonals)

Use framer-motion `useScroll` + `useTransform` per element (target ref, offsets like `["start end", "center center"]`). Each element **settles at its normal position when it reaches the center of the screen**, so reading is never disturbed.

| Where | Motion |
| --- | --- |
| Hero, while scrolling away | Name drifts **up-left** (x âˆ’40px, y âˆ’30px) and fades to 0.3; the summary and buttons drift **up-right**; the converging lines rotate slightly (â‰¤ 6Â°) and pan, as if the camera turns. |
| Projects title + chapter label | Slide in **from the left** (x âˆ’80px â†’ 0). |
| Project cards | Each card enters **diagonally from the bottom-right** (x 60px, y 40px, rotate 2Â° â†’ 0). Do not break the sticky deck: apply the motion to an inner wrapper, never to the sticky element itself, and never set `overflow: hidden` on any ancestor of the sticky cards. |
| About bento cards | Alternate: odd cards from the left-bottom diagonal, even cards from the right-bottom diagonal (Â±60px x, 40px y, Â±1.5Â° rotation â†’ 0), slightly staggered by position. |
| "How I work" steps | Steps slide in **one after another from the right**, following the thread's direction. |
| Contact | Tiles come from the bottom-left diagonal, the letter from the bottom-right; the thread finishes its outline as the letter settles. |

Numbers are starting points; tune them so it feels smooth, not jumpy. Desktop amplitudes as above; phones about 50%.

## 3. Optional, only if it stays smooth: one horizontal moment

Between About and Contact, a short **pinned horizontal band** (one screen tall pinned for ~150vh of scroll): the six "How I work" steps travel **right to left** across the screen as the user scrolls down, connected by the thread, which runs horizontally through them. If included, remove the duplicate steps from the About bento card. Skip this item if it makes the page feel heavy on a phone, and say so in the report.

## Rules

- Stack stays: React 19, TypeScript, CSS Modules, framer-motion. No new dependencies.
- Animate only `transform`, `opacity` and SVG stroke properties. Use motion values, no React state updates per scroll frame, no layout reads inside scroll callbacks. Target 60fps on a mid phone.
- No horizontal scroll at any width: use `overflow-x: clip` on the page wrapper (not `hidden`, which breaks sticky).
- `prefers-reduced-motion: reduce`: everything in its final position, thread drawn statically, no scroll-linked movement.
- Keep: the sticky project deck and its reading hold, the contact letter fold-and-fly, nav active section, keyboard access, all 4 languages. Do not touch `api/`.
- Features never import each other; shared hooks (e.g. a `useScrollDrift` helper) go to `src/components/` or `src/lib/`.
- Thread and decorative layers are `aria-hidden` and `pointer-events: none`.

## Done when

- `npm run build` and `npm run lint` pass.
- Checked in Chrome at 320, 390, 768 and 1440px, all four languages, motion on and off: no horizontal scroll, thread never over text, every button clickable, content at rest when centered.
- The sticky deck still pins and each card is fully readable before the next covers it.
- Report: changes per file, which optional items you did or skipped, screenshots you looked at, anything not verified.
