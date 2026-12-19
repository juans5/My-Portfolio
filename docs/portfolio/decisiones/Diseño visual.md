---
tags: [decision, diseno]
---

# Diseño visual

**Oscuro, editorial, cinematográfico.** Letra muy grande, mucho espacio, capturas reales de los proyectos y un solo acento dorado.

## Colores (`src/styles/tokens.css`)

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#0B0D10` | Fondo, el único |
| `--surface` | `#15181D` | Campos, marcos de proyecto |
| `--text` | `#F4F1EA` | Títulos y texto |
| `--muted` | `#A3A7AE` | Texto secundario |
| `--accent` | `#E8B23A` | Acción principal, sección activa, detalles. Nunca rellenos grandes |

También hay colores por proyecto (`--project-*`). Ningún hex fuera de `tokens.css`.

## Tipografía

- Títulos: Space Grotesk. Texto: DM Sans.
- Tamaño display: `clamp(2.75rem, 8vw, 7.5rem)`. Texto de al menos 16px; nada por debajo de 14px.

## Gustos de Juan

- **No le gustan los subrayados.**
- Quiere que todo hable de él y de lo que construyó, no adornos genéricos ([[lecciones/Contenido real|Contenido real]]).
- UI/UX excelente y creativa, pero minimalista: una línea dorada, sin partículas ni escenas 3D.

## Historial

- 2026-12: logo de Setrace real dentro de la animación del hero.
- 2026-12: favicon e imagen Open Graph (`docs/og/og.html`).
