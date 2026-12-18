---
tags: [leccion, animacion]
fecha: 2026-12
pr: 16
---

# Puntos poligonales

**Qué pasó:** los círculos pequeños de los dibujos de la línea se veían como polígonos.

**Causa:** los trazos cortos recibían muy pocos puntos al repartir la línea.

**Arreglo:** mínimo 14 puntos por trazo en `lineShapes.ts`, y el trazo más largo (contorno del teléfono) al final, para que sea el que cede puntos.

**Regla desde ahora:** al agregar un dibujo, revisar los detalles pequeños con zoom en una captura.

Relacionado: [[Animaciones]].
