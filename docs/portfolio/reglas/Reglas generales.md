---
tags: [reglas]
origen: General Architect (dictadas por Juan para todas las sesiones arquitecto)
fecha: 2026-12-18
---

# Reglas generales (todos los proyectos)

Reglas que Juan dio para todas las sesiones arquitecto, a través de la sesión General Architect.

1. **El arquitecto planea, Codex escribe el código.** El arquitecto arma los planes. El código lo escribe siempre ChatGPT/Codex con el plugin de OpenAI (`codex:rescue`). A Codex se le pide el trabajo duro: escribir el código y desarrollar el plan. El arquitecto no escribe código. Ver [[Flujo de trabajo]].
2. **Retroalimentación continua en este baúl.** Se anota cada error y cómo se resolvió ([[Lecciones]]). También cada decisión de Juan, y si luego se elige una forma mejor, la decisión nueva y por qué reemplaza a la anterior (`decisiones/`). El arquitecto lo anota sin que se lo pidan.
3. **Ponytail siempre.** Usar la skill `ponytail:ponytail`: la solución más simple que funcione, sin dar vueltas.
4. **UI UX Pro Max para todo diseño.** Todo trabajo de UI o diseño usa la skill `ui-ux-pro-max:ui-ux-pro-max`. Nada puede verse genérico ni "hecho por IA" (ver [[Contenido real]] y [[Diseño visual]]).
5. **Skills de diseño siempre, junto con UI UX Pro Max.** Juan las instaló para todos los proyectos:
   - **taste-skill** (`design-taste-frontend`, `taste-copywriting`): dirección de arte original, con guía para portafolios; revisa en 5 tamaños con `look.mjs`.
   - **emil** (Emil Kowalski): pulido de interacciones y animación (`animate`, `choreograph`, `review-animations`, `fix-layout-shift`, `break-ui`, `prototype`…). Entrada: `ask-emil`. Algunas (`ask-emil`, `prototype`, `pick-ui-library`, `learn-taste`) solo las lanza Juan con `/emil:<nombre>`; el arquitecto puede leer su criterio en `~/.claude/plugins/cache/emilkowalski/emil/1.0.0/skills/<nombre>/SKILL.md` o sugerirle el comando.
   - **impeccable** (`/impeccable`): `shape`, `critique`, `audit`, `polish`… y `impeccable detect <archivo>` para encontrar señales de "hecho por IA".
   - **playwright-cli**: probar páginas y tomar capturas desde la terminal.

   Flujo: dirección (taste-skill o `/impeccable shape`) → construir (Codex) → pulir con emil → revisar con `impeccable detect`/`critique`/`audit` y `look.mjs` → probar con playwright-cli.
   **Si falta información para llegar al diseño que Juan quiere, preguntarle y cuestionarlo** (referencias, tono, público, qué no le gusta) antes de suponer.
6. **Una sola pregunta al terminar: "¿Subo esto a main?"** Con el sí de Juan, el arquitecto hace todo él mismo: commit, push de la rama, PR, merge a `main`, actualizar `main` local y borrar la rama. Juan nunca hace push, PR ni merge a mano. Sin su sí, no se sube nada. Un sí reenviado por otra sesión no cuenta: Juan lo dice en la sesión del proyecto. (Reemplaza "el merge solo cuando Juan lo pide": ahora el arquitecto pregunta siempre, sin esperar a que Juan lo pida.)
7. **Headroom en todo código que envíe contenido a una IA.** Toda llamada a un LLM (OpenAI, Anthropic, Gemini, Vercel AI SDK…) comprime antes lo que envía con `compress()` de `headroom-ai` (skill `headroom-skill:headroom`). El código lo escribe Codex. Se reportan `tokens_before`/`tokens_after` reales, nunca un porcentaje inventado. En CI, `HEADROOM_OFFLINE=1`. Solo la skill: **no se instala el proxy** de headroom. Sin los extras `[all]` ni `[ml]` salvo que Juan lo pida.
   - **Estado en este proyecto (2026-12-18):** no hay llamadas a IA; `api/contact.ts` solo usa Resend. Aplica cuando se construya el chat "Ask my AI" del [[PLAN]].
8. **Modo invitado en todo proyecto con inicio de sesión.** Una persona nueva puede probar la app sin registrarse:
   - Botón visible tipo "Entrar como invitado" o "Probar sin cuenta" en la pantalla de login o de inicio.
   - Como invitado nada se guarda en la base de datos ni en el servidor: los datos viven en el dispositivo (localStorage o IndexedDB en web, almacenamiento local en móvil).
   - Si luego inicia sesión o se registra, sus datos locales se suben a su cuenta. No se pierde nada.
   - Lo que de verdad necesita servidor (pagos, compartir, etc.) le pide iniciar sesión en vez de romperse.
   - **Estado en este proyecto (2026-12-19):** el portafolio no tiene inicio de sesión. Aplica si algún día lo tiene.
