---
tags: [leccion, entorno]
fecha: 2026-12-21
---

# Medir con el equipo libre

**Qué pasó:** Lighthouse dio 65 en móvil, pero el equipo estaba al 100% de CPU y con unos 0,3 GB de memoria libre porque había varias sesiones trabajando a la vez.

**Causa:** los tiempos absolutos incluyen lo que hacen los demás programas.

**Regla desde ahora:** mirar CPU y memoria antes de medir. Si el equipo está ocupado, comparar variantes una detrás de otra por trabajo por cuadro (métricas de Chrome), repetir la primera al final para ver si cambió, y no dar la nota de Lighthouse como buena.

Relacionado: [[Animaciones fuera de pantalla]].
