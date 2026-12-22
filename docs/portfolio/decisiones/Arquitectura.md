---
tags: [decision, arquitectura]
---

# Arquitectura

Reglas de código que salen de aquí: [[AGENTS]].

## Stack

- **Vite + React 19 + TypeScript + CSS Modules + framer-motion.** Es una sola página: no necesita Next.js, router, Tailwind ni librería de estado.
- Fuentes propias con `@fontsource-variable` (sin pedir nada a Google Fonts).
- Iconos con `react-icons`. Métricas con `@vercel/analytics`.
- Alias `@` apunta a `src/`.

## Carpetas

```
api/contact.ts          Formulario de contacto (Vercel + Resend)
src/
  components/           Lo que usan 2 o más features (Reveal, Actions)
  features/             nav, hero, house, projects, about, contact, story, not-found
  i18n/                 en.ts (fuente), es.ts, fr.ts, it.ts, I18nProvider, useText
  lib/                  site.ts (enlaces, SECTIONS), useScrollDrift.ts, lineShapes.ts
  styles/               tokens.css, global.css
docs/portfolio/         Este baúl
docs/cv, docs/og        Fuentes HTML del CV y de la imagen para redes
```

- Una feature nunca importa otra; sin barriles `index.ts`.
- `404.html` es una segunda entrada de Vite (`src/not-found.tsx`) para la página 404 propia.

## Idiomas

- Diccionarios tipados en `src/i18n/`, sin librería. Inglés por defecto; el selector cambia a español, francés o italiano y recuerda la elección.
- `es`, `fr` e `it` usan `satisfies typeof en`: si falta un texto, TypeScript falla.

## Contacto

- `api/contact.ts` valida nombre (≤100), email, mensaje (≤3000) y un campo trampa (honeypot), y envía con la API de Resend con `reply_to` del visitante.
- Variables en Vercel: `RESEND_API_KEY` y `CONTACT_TO`. En local viven en `.env` (ignorado por git).
- Neon se descartó: el registro de Resend basta por ahora.
- Ver [[lecciones/Resend sin dominio|Resend sin dominio]].

## Publicación

- Vercel publica cada merge a `main`. Si no publica, se lanza el despliegue a mano ([[lecciones/Vercel no despliega|Vercel no despliega]]).

## Historial

- 2026-12: repo movido fuera de OneDrive a `C:\dev\my-portfolio`.
- 2026-12: secciones importadas normalmente (no lazy) para que `/#contact` funcione ([[lecciones/Enlaces directos rotos|Enlaces directos rotos]]).
- 2026-12: todo en `rem` y la raíz crece por encima de 1440px ([[lecciones/Probar pantallas grandes|Probar pantallas grandes]]).
- 2026-12: historial reescrito para quitar el crédito de Claude ([[lecciones/Sin crédito de Claude|Sin crédito de Claude]]).
- 2026-12: baúl de Obsidian en `docs/portfolio`.
- 2026-12-21: `index.html` lleva dirección canónica y datos `ProfilePage` para buscadores, sin cargo ni datos de contacto.
