# Portfolio redesign plan

Written by the architecture session (Claude). Implemented by ChatGPT (Codex), one phase at a time.
Claude reviews each phase before the next one starts. Tick items only after that review.

## Direction

**Dark, editorial, cinematic.** Very large type, lots of empty space, real project screenshots as the main visual, one gold accent.
One strong animation per section, not ten weak ones.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0B0D10` | Page background, the only one |
| `--surface` | `rgb(21 24 29 / .58)` | Glass cards |
| `--text` | `#F4F1EA` | Headings, body |
| `--muted` | `#A3A7AE` | Secondary text |
| `--accent` | `#E8B23A` | Primary action, active nav, small highlights. Never large fills |
| `--danger` | `#FF8A80` | Form errors |

- Type: Space Grotesk (headings), DM Sans (body). Self-hosted, no Google Fonts request.
- Display size: `clamp(2.75rem, 14vw, 10rem)` for the name, `clamp(2.75rem, 7vw, 6rem)` for section titles. Body: at least 16px. Nothing under 14px.
- Motion: 200ms for hover and press, 500–700ms for reveals, animate `transform` and `opacity` only, reveal once.
- Every animation has a `prefers-reduced-motion` version that shows the final state.

## Architecture

Stay on Vite + React + CSS Modules + Framer Motion. No Next.js, router, Tailwind or state library: one page does not need them.

```
api/
  contact.ts            POST endpoint: validate, save, notify
src/
  App.tsx  main.tsx
  components/           Used by 2+ features: Button, Section, Reveal
  features/
    nav/                Moves out of hero
    hero/
    projects/           components/ + projects.data.ts
    about/
    contact/            components/ContactForm.tsx + contact.schema.ts
  i18n/                 en.ts (source of truth), es.ts, fr.ts, it.ts, provider
  lib/                  External setup: motion presets, db client
  utils/                Pure functions
  styles/               tokens.css, global.css
```

Rules:

1. A feature never imports another feature. Shared code moves up to `components/`, `lib/` or `utils/`.
2. Import files directly (`@/components/Button`). No `index.ts` barrels.
3. Create a folder only when there is a file to put in it.
4. No raw hex colors outside `tokens.css`.
5. Section ids are named constants, never array positions.

## Checklist

### Phase 1: Foundation and bugs

- [x] **1. Move the repo out of OneDrive**, for example to `C:\dev\my-portfolio`. Source files are cloud-only and reads hang for minutes.
- [x] **2. Reorganize folders** to the tree above. Remove barrels (`projects/components/index.ts` and `Carousel.tsx` import each other) and `const [, , { href }] = NAV_LINKS`.
- [x] **3. Add design tokens** and replace every hard-coded color, size and breakpoint. Remove the duplicate `App.css` import.
- [x] **4. Fix the parallax.** `ParallaxLayer.tsx` does `value + strength`, so all layers move the same distance. Normalize the mouse to -0.5..0.5 and multiply.
- [x] **5. Fix direct links.** Opening `/#contact` stays at the top, because sections are lazy-loaded. Import sections normally and use native anchors with `scroll-behavior` and `scroll-margin-top`.
- [x] **6. Update dev dependencies.** `npm audit` reports 18 issues, all in dev tools and none in production packages.

### Phase 2: Redesign

- [x] **7. Hero:** name and role in display type, one line of value, two actions (contact, CV). One background effect instead of 9 endless particle layers.
- [x] **8. Navigation:** quiet text links, active section in gold, language selector. Mobile targets at least 44px (now 26px high, 10px text).
- [x] **9. Projects:** replace the carousel with full-width stacked case studies. Removes the resize bug and the hidden third project.
- [x] **10. Project content:** problem, my role, result, visible stack, live demo and code links. Replace the ChatBot login screenshot.
- [x] **11. About:** bento grid with bio, Bogotá clock, experience, current projects, stack and work flow (PR #4). A photo could still be added.
- [x] **12. Stack:** named tools in the About orbit card; Memorama was removed.
- [x] **13. Languages:** everything in English by default. A selector switches the content to Spanish, French or Italian and remembers the choice. Typed dictionaries in `src/i18n/`, no library.

### Phase 3: Motion and media

- [x] **14. Hero entrance:** headline lines rise from a mask, once, under 1 second.
- [x] **15. Projects on scroll:** stacked card deck at all sizes (PR #3), with a reading hold per card (PR #5).
- [x] **16. Hero animation** (instead of a video): one gold line turns from a tangle into a web page and Setrace (`LineStory.tsx`). Beside the name on desktop, below the buttons on phones.
- [ ] **17. Project previews:** 5–8s real screen recordings that play in view. Not AI video: recruiters need to see the real product.

### Phase 4: Contact

- [x] **18. Form:** "Write me a letter" with fold-and-fly animation, error state that keeps the draft, icon tiles (PRs #4, #5).
- [x] **19. Backend:** `api/contact.ts` on Vercel, email through Resend. Neon was skipped: Resend's log is enough for now.

### Phase 5: Launch

- [ ] **20. SEO and quality:** favicon, Open Graph image, meta description per language, canonical address and `ProfilePage` data done. Still to do: Lighthouse with the computer idle (65 on mobile on 2026-12-21, measured on a busy machine), Safari, Firefox and a real phone.

## Status, December 2026

Done and live: hero, projects deck, About bento grid, Contact letter, 4 languages, CV (one page, "Senior AI Software Developer · LLM Workflows").

### Still to do

- [x] **Favicon and Open Graph image** (item 20). Highest value for the least work: every shared link shows them.
- [x] **Navigation** (item 8): mark the active section, 44px tap targets on phones.
- [x] **Hero entrance** (item 14).
- [ ] **Setrace screenshots with real data.** The card shows an empty app: "0/3" sessions, "Log your first weight" and "No data yet", next to text that says it is used daily. Postponed: Juan will send new pictures.
- [x] **ONMO+ picture:** screens of the new onmoplus.com (2026-12-21).
- [x] **ONMO+ text and link:** the card links to onmoplus.com. The text describes the landing page Juan built, live for more than 6 months (2026-12-22).
- [x] **The house behind the page** (2026-12-22): one room per section, with the hero line story in the Home room.
- [x] **Title and experience text:** "Senior" and "3+ years" stay. Juan has more than 3 years building projects (decided 2026-12-21).
- [ ] **Content without JavaScript:** the page arrives empty. Render the text at build time.
- [ ] **Spam limit on the contact form:** a Vercel firewall rule, at most 3 letters per IP per hour. Add it in the Vercel dashboard: Firewall, New rule, path `/api/contact`, rate limit 3 per hour by IP.
- [ ] **Custom domain** (for example juansimon.dev). Looks professional, and once verified in Resend the letters can go to simontellez05@gmail.com instead of the Resend account inbox (`CONTACT_TO` in Vercel).
- [x] **Spanish CV** (`docs/cv/cv-es.html` → PDF), linked when the site is in Spanish.
- [x] **Clean up:** delete `public/designs/` (local only, ignored by git).
- [ ] **Vercel Analytics:** code added, but it was never turned on (checked 2026-12-21). Vercel dashboard, project, Analytics, Enable.

### Creative ideas

- [ ] **"Ask my AI" chat:** a small assistant that answers recruiters' questions about Juan from the CV and project data (Claude API, short answers, rate limited). It shows the "LLM Workflows" title instead of just claiming it.
- [ ] **"How this site was built" page:** the architect + builder workflow (Claude designs and reviews, ChatGPT/Codex builds), with real briefs and before/after screenshots. Strong proof of AI workflow skills.
- [ ] **Case study page per project:** problem, architecture diagram, decisions, what AI did and what Juan decided, results.
- [ ] **Live "currently building" card:** latest commit per project from the GitHub API, so the About card is never stale.
- [ ] **Command palette (Ctrl+K):** jump to sections, copy email, open CV, switch language.
- [x] **Custom 404 page:** the gold thread writes 404 and snaps (`404.html`, `src/features/not-found/`).
- [ ] **Writing section:** short notes on Claude skills, MCP servers, agents and sub-agents. Good for search and for LinkedIn posts.
- [ ] **Small easter egg:** a hidden terminal (type `help`) with a few commands about Juan.

## Contact backend (as built)

- `api/contact.ts` validates name (≤100), email, message (≤3000) and a hidden honeypot field, then sends through the Resend REST API with `reply_to` set to the visitor.
- Vercel variables: `RESEND_API_KEY` (send-only key) and `CONTACT_TO` (the inbox). Locally the same values live in `.env`, which git ignores.
- Without a verified domain Resend only delivers to the Resend account's own address, so `CONTACT_TO` must stay that address until a domain is verified.

## Definition of done, every phase

- `npm run build` and `npm run lint` pass.
- No horizontal scroll at 375px. Everything works with the keyboard.
- Works with reduced motion on.
- Codex reports what it changed and what it did not verify.
