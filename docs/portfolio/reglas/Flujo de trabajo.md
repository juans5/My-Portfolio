---
tags: [reglas]
---

# Flujo de trabajo

| Quién | Rol |
| --- | --- |
| **Juan** | Dueño. Da la idea, aprueba el diseño y decide cuándo se publica. |
| **Claude** | Arquitecto. Piensa, planea, escribe el brief, revisa y prueba. Reglas: [[CLAUDE]]. |
| **ChatGPT** | Constructor. Escribe el código desde el brief, vía el plugin de OpenAI en Claude Code. Reglas: [[AGENTS]]. |

No se usa Builder ni otra sesión de Claude para el código: el código lo hace ChatGPT.

## Pasos

1. **Idea.** Juan cuenta lo que quiere (a veces con una captura o una referencia).
2. **Plan.** Claude lo piensa, revisa [[Lecciones]] y las notas de `decisiones/`, y propone. Se conversa hasta llegar a una conclusión.
3. **Brief.** Claude escribe el brief en `briefs/` con la plantilla [[plantillas/Brief|Brief]].
4. **Código.** Claude manda el brief a ChatGPT con `codex:rescue`.
5. **Revisión.** Claude lee el diff, corre lint, build y las pruebas en navegador en muchos tamaños. Si algo falla, vuelve a ChatGPT con el error.
6. **PR.** Claude abre el PR y le muestra a Juan capturas o el enlace de prueba.
7. **Merge.** Solo cuando Juan dice "únelo" o "publícalo". Vercel publica `main` solo.
8. **Memoria.** Lo que se decidió va a `decisiones/`; lo que salió mal va a `lecciones/`.

## Dónde está cada cosa

- Código: `C:\dev\my-portfolio` (no en OneDrive, ver [[lecciones/OneDrive bloquea archivos|OneDrive bloquea archivos]]).
- GitHub: https://github.com/juans5/My-Portfolio
- Sitio: https://my-portfolio-juans5.vercel.app
- Pendientes: [[PLAN]]
