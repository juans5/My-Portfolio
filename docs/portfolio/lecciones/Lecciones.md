---
tags: [leccion, indice]
---

# Lecciones aprendidas

Cada problema que ya pasó, con la regla para que no se repita. Claude y ChatGPT leen esta lista antes de trabajar.
Para una lección nueva: copia la plantilla [[plantillas/Lección|Lección]], guárdala en `lecciones/` y añade aquí su línea.

| Lección | Regla desde ahora | Área |
| --- | --- | --- |
| [[Probar pantallas grandes]] | Revisar 1920x950 y 2560x1453 antes de publicar; tamaños en `rem`. | UI |
| [[Línea alineada con el nombre]] | Medir centros en muchos tamaños; no tocar diseños que Juan ya aprobó. | UI |
| [[Temblor en móviles]] | Nada de transformaciones con JS ligadas al scroll en pantallas táctiles. | Animación |
| [[El fondo llega tarde]] | La visibilidad se decide con la posición real del scroll; probar subidas rápidas. | Animación |
| [[Animaciones fuera de pantalla]] | Las animaciones infinitas se pausan cuando no se ven. | Animación |
| [[Medir con el equipo libre]] | Mirar CPU y memoria antes de medir; comparar variantes, no notas absolutas. | Entorno |
| [[Contenido real]] | Mostrar cosas reales de Juan, nunca relleno genérico. | Diseño |
| [[Puntos poligonales]] | Mínimo 14 puntos por trazo en los dibujos de la línea. | Animación |
| [[Enlaces directos rotos]] | No cargar secciones en lazy; usar anclas nativas. | Arquitectura |
| [[Sin crédito de Claude]] | Ningún co-autor ni pie de Claude en commits o PRs. | Git |
| [[OneDrive bloquea archivos]] | El repo vive en `C:\dev\my-portfolio`, nunca en OneDrive. | Entorno |
| [[PowerShell y acentos]] | Escribir archivos en UTF-8 sin BOM y leer con `-Encoding utf8`. | Entorno |
| [[Vercel no despliega]] | Comprobar el despliegue tras cada merge; si no hay, lanzarlo a mano. | Publicación |
| [[Resend sin dominio]] | Sin dominio verificado, Resend solo envía al correo de la cuenta. | Contacto |
| [[Nombre del baúl]] | En Obsidian el nombre del baúl es el nombre de la carpeta. | Baúl |
