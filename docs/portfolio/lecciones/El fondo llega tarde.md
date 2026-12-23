---
tags: [leccion]
area: Animación
fecha: 2026-12-22
---

# El fondo llega tarde

**Qué pasó:** Al subir rápido, sobre todo en el teléfono, el dibujo dorado y la casa final seguían encendidos detrás del nombre de Juan y de los botones de contacto.

**Por qué:** La cámara del fondo sigue el scroll con un resorte y llega hasta un segundo tarde. Todo lo que se dibujaba dependía de esa posición atrasada.

**Solución:** La cámara conserva su movimiento suave. Lo que pertenece a una parte de la página (dibujo, nombres, techos, iniciales) solo se ve si coinciden la posición atrasada y la real. Encargo: `briefs/fast-scroll-overlap.md`.

**Regla:** Si algo sigue el scroll con retraso, su visibilidad se decide también con la posición real. Probar siempre subidas rápidas, no solo bajar despacio.
