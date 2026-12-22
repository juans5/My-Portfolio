---
tags: [leccion, animacion]
fecha: 2026-12-21
---

# Animaciones fuera de pantalla

**Qué pasó:** con la página quieta arriba del todo, el reloj, el globo, los anillos de herramientas y los brillos de los iconos seguían animándose sin verse. Eran cerca de la mitad del trabajo de cada cuadro (4,3 ms con ellas y sin ellas 2,2 ms).

**Causa:** una animación CSS infinita no se detiene sola al salir de la pantalla.

**Arreglo:** `App.tsx` marca con `data-offscreen` las secciones que no se ven y `global.css` pausa sus animaciones.

**Regla desde ahora:** toda animación infinita vive dentro de un `header` o `section` con id, para que se pause sola. Las que se dibujan con JS se detienen con `IntersectionObserver`, como `LineStory.tsx`.

Relacionado: [[Animaciones]], [[Medir con el equipo libre]].
