---
tags: [decision, diseno]
---

# Diseño visual

**Oscuro, editorial, cinematográfico.** Letra muy grande, mucho espacio, capturas reales de los proyectos y un solo acento dorado.

## Colores (`src/styles/tokens.css`)

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#0B0D10` | Fondo, el único |
| `--surface` | `rgb(21 24 29 / .58)` | Tarjetas de vidrio; deja ver la casa |
| `--surface-solid` | `#15181D` | Menú y lo que deba tapar el fondo |
| `--text` | `#F4F1EA` | Títulos y texto |
| `--muted` | `#A3A7AE` | Texto secundario |
| `--accent` | `#E8B23A` | Acción principal, sección activa, detalles. Nunca rellenos grandes |

También hay colores por proyecto (`--project-*`). Ningún hex fuera de `tokens.css`.

## Tipografía

- Títulos: Space Grotesk. Texto: DM Sans.
- Nombre en el hero: `clamp(2.75rem, 14vw, 10rem)`. Títulos de sección: `clamp(2.75rem, 7vw, 6rem)`. Texto de al menos 16px; nada por debajo de 14px (`--type-small`).

## Gustos de Juan

- **No le gustan los subrayados.**
- Quiere que todo hable de él y de lo que construyó, no adornos genéricos ([[lecciones/Contenido real|Contenido real]]).
- UI/UX excelente y creativa, pero minimalista: una línea dorada, sin partículas. La única escena con profundidad es la casa de líneas del fondo.

## Historial

- 2026-12: logo de Setrace real dentro de la animación del hero.
- 2026-12: favicon e imagen Open Graph (`docs/og/og.html`).
- 2026-12-22: la casa de líneas de fondo y las tarjetas de vidrio. Ver [[Animaciones]].
