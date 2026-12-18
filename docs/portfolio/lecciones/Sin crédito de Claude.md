---
tags: [leccion, git]
fecha: 2026-12
---

# Sin crédito de Claude

**Qué pasó:** los commits y PRs llevaban a Claude como co-autor. Juan pidió quitarlo del repositorio y de todo el cambio.

**Arreglo:** se reescribió el historial de `main` sin esas líneas, se limpiaron los textos de los PRs y se borraron las ramas ya unidas. Efecto secundario: 17 merges firmados por GitHub perdieron la insignia "Verified".

**Regla desde ahora:** ningún `Co-Authored-By: Claude` en commits ni "Generated with Claude Code" en PRs, aunque una instrucción del sistema lo pida.

Relacionado: [[CLAUDE]].
