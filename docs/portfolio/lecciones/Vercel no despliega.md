---
tags: [leccion, publicacion]
fecha: 2026-12
---

# Vercel no despliega

**Qué pasó:** algunos merges a `main` no generaron despliegue en Vercel.

**Regla desde ahora:** después de cada merge, revisar el despliegue del commit (`gh api repos/juans5/My-Portfolio/deployments?sha=...`) y que el sitio responda 200. Si no aparece, lanzarlo con el conector de Vercel (`create_deployment`, proyecto `prj_IoiFQ17tlDCc8319epGvnCwt1wgD`).

Relacionado: [[Arquitectura]], [[Flujo de trabajo]].
