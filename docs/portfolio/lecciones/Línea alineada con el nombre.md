---
tags: [leccion, ui]
fecha: 2026-12
pr: 14
---

# Línea alineada con el nombre

**Qué pasó:** en algunos escritorios la animación quedaba más arriba o más abajo que el nombre. Juan: "no puede estar desalineado".

**Causa:** la animación y el texto no compartían fila; su altura dependía de la ventana.

**Arreglo:** desde 1280px comparten fila de la rejilla, con `contain: size` y un pequeño ajuste vertical. Tablet y 1028 se dejaron como estaban porque Juan ya los había aprobado.

**Regla desde ahora:** medir el centro del nombre y de la animación en muchos tamaños (no a ojo). Si Juan aprobó un tamaño, limitar el cambio a los demás.

Relacionado: [[UI y UX]], [[Probar pantallas grandes]].
