---
tags: [leccion, animacion]
fecha: 2026-12
---

# Temblor en móviles

**Qué pasó:** en el teléfono los elementos grandes temblaban al hacer scroll.

**Causa:** el navegador táctil mueve la página en otro hilo, y las transformaciones hechas con JS llegan un cuadro tarde.

**Arreglo:** `useScrollDrift` y `useMotionScale` (`src/lib/useScrollDrift.ts`) apagan el movimiento en pantallas táctiles (`pointer: coarse`) cuando el elemento lo pide, y lo reducen a la mitad en teléfonos.

**Regla desde ahora:** ningún movimiento ligado al scroll con JS en pantallas táctiles. Si hace falta, usar CSS o mostrar el estado final.

Relacionado: [[Animaciones]].
