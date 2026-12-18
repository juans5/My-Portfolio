---
tags: [leccion, arquitectura]
fecha: 2026-12
---

# Enlaces directos rotos

**Qué pasó:** abrir `/#contact` se quedaba arriba de la página.

**Causa:** las secciones se cargaban en lazy, así que la sección no existía cuando el navegador buscaba el ancla.

**Arreglo:** importar las secciones normalmente y usar anclas nativas con `scroll-behavior` y `scroll-margin-top`.

**Regla desde ahora:** no cargar secciones de la página en lazy. Los ids salen de `SECTIONS` en `src/lib/site.ts`.

Relacionado: [[Arquitectura]].
