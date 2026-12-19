---
tags: [leccion, contacto]
fecha: 2026-12
---

# Resend sin dominio

**Qué pasó:** las cartas del formulario no llegaban a cualquier correo.

**Causa:** sin un dominio verificado, Resend solo entrega al correo de la propia cuenta.

**Regla desde ahora:** `CONTACT_TO` en Vercel queda con el correo de la cuenta de Resend hasta tener dominio propio (por ejemplo juansimon.dev). Ver [[PLAN]].

Relacionado: [[Arquitectura]].
