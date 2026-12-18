---
tags: [leccion, entorno]
fecha: 2026-12
---

# OneDrive bloquea archivos

**Qué pasó:** leer archivos del proyecto tardaba minutos o se colgaba.

**Causa:** OneDrive deja los archivos solo en la nube hasta que se abren.

**Arreglo:** el repo se movió a `C:\dev\my-portfolio`.

**Regla desde ahora:** trabajar siempre en `C:\dev\my-portfolio`. La carpeta vieja en OneDrive (Escritorio\PortafolioDev) no es el proyecto; la terminal de Claude a veces vuelve ahí, así que cada comando empieza con `Set-Location C:\dev\my-portfolio`.

Relacionado: [[Flujo de trabajo]], [[PowerShell y acentos]].
