---
tags: [reglas]
---

# Reglas para ChatGPT (constructor)

ChatGPT escribe el código a partir del brief que prepara Claude. Ver [[Flujo de trabajo]] y [[CLAUDE]].

## Cómo trabajar

1. Lee el brief completo y el código que vas a tocar antes de cambiar nada.
2. Cambia solo lo que pide el brief. Si algo no cuadra, dilo en vez de adivinar.
3. No hagas commit, push ni merge salvo que el brief lo pida.
4. Al terminar, reporta qué cambiaste, qué probaste y qué **no** pudiste comprobar.
5. Revisa [[Lecciones]] antes de empezar: son errores que ya pasaron.

## Stack

Vite 7, React 19, TypeScript, CSS Modules, framer-motion, react-icons, `@vercel/analytics`. Sin router, Tailwind ni librería de estado. Detalle en [[Arquitectura]].

## Reglas de código

1. Una feature nunca importa otra. Lo compartido sube a `src/components/`, `src/lib/` o `src/utils/`.
2. Importa archivos directamente (`@/components/Reveal`). Sin `index.ts` de barril.
3. Crea una carpeta solo cuando haya un archivo para ella.
4. Ningún color hex fuera de `src/styles/tokens.css`. Usa los tokens ([[Diseño visual]]).
5. Los ids de sección son constantes (`SECTIONS` en `src/lib/site.ts`), nunca posiciones de un array.
6. Tamaños en `rem` (no `px`) para que el sitio escale en pantallas grandes. Excepción: media queries, unidades SVG y `clip-path`.
7. Textos en `src/i18n/`: `en.ts` es la fuente; `es`, `fr` e `it` usan `satisfies typeof en`. Todo texto nuevo va en los 4 idiomas.
8. Sin subrayados en enlaces ni botones.
9. Anima solo `transform` y `opacity`. Toda animación tiene versión de movimiento reducido que muestra el estado final ([[Animaciones]]).
10. Nada de transformaciones ligadas al scroll con JS en pantallas táctiles ([[lecciones/Temblor en móviles|Temblor en móviles]]).
11. Nunca subas `.env` ni claves.

## Listo significa

- `npm run lint` y `npm run build` pasan.
- Sin scroll horizontal en 375px; funciona con teclado y con movimiento reducido.
- Revisado en pantallas grandes y altas, no solo en el portátil ([[lecciones/Probar pantallas grandes|Probar pantallas grandes]]).
