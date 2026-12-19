---
tags: [leccion, entorno]
fecha: 2026-12
---

# PowerShell y acentos

**Qué pasó:** textos con tildes salían dañados al leer o escribir archivos desde PowerShell 5.1.

**Regla desde ahora:**
- Leer con `Get-Content -Encoding utf8`.
- Escribir con `[IO.File]::WriteAllText(ruta, texto, (New-Object Text.UTF8Encoding($false)))` (UTF-8 sin BOM), o con la herramienta de escritura de archivos.
- Evitar construcciones como `[bool](cmd; $LASTEXITCODE)`: dan error de sintaxis.

Relacionado: [[OneDrive bloquea archivos]].
