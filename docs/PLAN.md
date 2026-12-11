# Portfolio redesign plan

Written by the architecture session (Claude). Implemented by ChatGPT (Codex), one phase at a time.
Claude reviews each phase before the next one starts. Tick items only after that review.

## Direction

**Dark, editorial, cinematic.** Very large type, lots of empty space, real project screenshots as the main visual, one gold accent.
One strong animation per section, not ten weak ones.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0B0D10` | Page background, the only one |
| `--surface` | `#15181D` | Form fields, project frames |
| `--text` | `#F4F1EA` | Headings, body |
| `--muted` | `#A3A7AE` | Secondary text |
| `--accent` | `#E8B23A` | Primary action, active nav, small highlights. Never large fills |
| `--danger` | `#FF8A80` | Form errors |

- Type: Space Grotesk (headings), DM Sans (body). Self-hosted, no Google Fonts request.
- Display size: `clamp(2.75rem, 8vw, 7.5rem)`. Body: at least 16px. Nothing under 14px.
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

- [x] **7. Hero:** name and role in display type, one line of value, two actions (see projects, contact). One background effect instead of 9 endless particle layers.
- [ ] **8. Navigation:** quiet text links, active section marked, one gold contact button. Mobile targets at least 44px (now 26px high, 10px text).
- [x] **9. Projects:** replace the carousel with full-width stacked case studies. Removes the resize bug and the hidden third project.
- [x] **10. Project content:** problem, my role, result, visible stack, live demo and code links. Replace the ChatBot login screenshot.
- [ ] **11. About:** real heading text, photo, short bio, 3 facts, timeline from the CV. The bio still says "hace un año".
- [ ] **12. Stack:** grouped list with names, not mystery icons. Fix Zustand, which is missing from Memorama because tech id 9 is commented out.
- [x] **13. Languages:** everything in English by default. A selector switches the content to Spanish, French or Italian and remembers the choice. Typed dictionaries in `src/i18n/`, no library.

### Phase 3: Motion and media

- [ ] **14. Hero entrance:** headline lines rise from a mask, once, under 1 second.
- [ ] **15. Projects on scroll:** each screenshot scales from 0.92 to 1 and its text follows. Use Framer Motion `useScroll`.
- [ ] **16. Hero video (optional, Higgsfield):** one silent 6–8s abstract loop, under 2 MB, poster image first, off on mobile and reduced motion.
- [ ] **17. Project previews:** 5–8s real screen recordings that play in view. Not AI video: recruiters need to see the real product.

### Phase 4: Contact form and database

- [ ] **18. Form:** name, email, message. Visible labels, errors beside fields, loading, success and failure states. Typed text survives a failure.
- [ ] **19. Backend:** `api/contact.ts` on Vercel, Postgres on Neon, email through Resend. Details below.

### Phase 5: Launch

- [ ] **20. SEO and quality:** title, description, Open Graph image, favicon, one `h1`, image `alt`, clickable email and phone, WebP images. Keyboard pass, 375/768/1440px check, Lighthouse run.

## Contact backend

```sql
create table contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) <= 254),
  message text not null check (char_length(message) between 10 and 2000),
  ip_hash text not null,
  created_at timestamptz not null default now()
);
create index on contact_messages (ip_hash, created_at);
```

- Validate on the server with the same rules as the client. Parameterized queries only.
- Spam: hidden honeypot field, and at most 3 messages per `ip_hash` per hour. Hash the IP with a secret salt.
- Save first, then send the email. If the email fails, log it and still return success, because the message is stored.
- Escape user text in the email. Set `replyTo` to the visitor, never `from`.
- Secrets only in Vercel environment variables, never with a `VITE_` prefix.
- One test file for validation and the rate limit.

## Definition of done, every phase

- `npm run build` and `npm run lint` pass.
- No horizontal scroll at 375px. Everything works with the keyboard.
- Works with reduced motion on.
- Codex reports what it changed and what it did not verify.
