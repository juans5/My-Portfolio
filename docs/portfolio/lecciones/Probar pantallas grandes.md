---
tags: [leccion, ui]
fecha: 2026-12
pr: 15
---

# Probar pantallas grandes

**Qué pasó:** en 2560x1453 aparecía un espacio negro enorme arriba del hero. Juan lo vio antes que nosotros y con razón se molestó.

**Causa:** el texto del hero siempre estuvo abajo; al mover la animación junto al nombre, el hueco se hizo visible. Solo se había probado en tamaños de portátil.

**Arreglo:** hero centrado en vertical desde 1280px, altura máxima desde 900px y todo el sitio en `rem` con la raíz creciendo por encima de 1440px.

**Regla desde ahora:** antes de publicar, probar también 1920x950 y 2560x1453 (y pantallas altas como 1440x1427). Tamaños nuevos siempre en `rem`.

Relacionado: [[UI y UX]], [[Línea alineada con el nombre]].
