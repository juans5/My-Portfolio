# Juan Simón Téllez, portfolio

**Live: [my-portfolio-juans5.vercel.app](https://my-portfolio-juans5.vercel.app)**

![Preview of the portfolio](public/og.png)

A one-page site about the systems I build, told with a single gold line. It starts as a tangle, a real problem, and runs down the page through my projects, my way of working and a letter you can send me.

## Worth a look

- **The house** behind the page is drawn in lines on one canvas. Scrolling walks through a room per section, and in the first one a tangle turns into a web page and then into Setrace, my training tracker: [`houseScene.ts`](src/features/house/houseScene.ts).
- **The thread** is measured from the real layout, so it passes between the cards at any width: [`geometry.ts`](src/features/story/geometry.ts).
- **The project deck** stacks cards with native sticky positioning and still works with the keyboard: [`ProjectDeck.tsx`](src/features/projects/ProjectDeck.tsx).
- **The letter** folds and flies away when it is sent. If sending fails, the draft stays: [`Contact.tsx`](src/features/contact/Contact.tsx) and [`api/contact.ts`](api/contact.ts).
- **Four languages** (English, Spanish, French, Italian) without a library. TypeScript fails the build if a translation is missing.
- **Reduced motion** shows every section in its final state.

## Built with

React 19, TypeScript, Vite, CSS Modules and Framer Motion. The contact form is a Vercel function that sends email through Resend.

## Run it

Needs Node.js 22.12 or newer.

```bash
git clone https://github.com/juans5/My-Portfolio.git
cd My-Portfolio
npm install
npm run dev
```

`npm run dev` serves the page only. To send letters, deploy to Vercel with `RESEND_API_KEY` and `CONTACT_TO` set.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Type check and production build |
| `npm run lint` | ESLint |

## Structure

```
api/          Contact form endpoint
src/
  features/   One folder per section: hero, house, projects, about, contact, story, nav, not-found
  i18n/       Texts. en.ts is the source
  lib/        Links, section ids and shared scroll motion
  styles/     Design tokens and global styles
docs/         Project notes (an Obsidian vault, in Spanish) and the CV source
```

The decisions behind the site, and the mistakes that shaped them, are in [`docs/portfolio`](docs/portfolio/Inicio.md).

## Contact

[LinkedIn](https://linkedin.com/in/juan-simon-developer) · [simontellez05@gmail.com](mailto:simontellez05@gmail.com)
