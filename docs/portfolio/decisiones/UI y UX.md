---
tags: [decision, ux]
---

# UI y UX

## Secciones

| Sección | Decisión |
| --- | --- |
| Navegación | Enlaces discretos, sección activa en dorado y selector de idioma. Toques de al menos 44px en móvil. |
| Hero | Nombre y rol en letra display, una línea de valor, dos acciones ("Let's talk", que baja a contacto, y "View CV") y la animación de la línea ([[Animaciones]]). |
| Proyectos | Mazo de tarjetas apiladas en todos los tamaños, con pausa de lectura por tarjeta. Proyectos reales: Setrace y Onmo. |
| Sobre mí | Rejilla bento: bio, reloj de Bogotá, experiencia, proyectos actuales, stack y forma de trabajo. |
| Contacto | "Escríbeme una carta": formulario que se dobla y vuela. Si falla, conserva el borrador. |
| 404 | Página propia: la línea dorada escribe 404 y se rompe. |
| CV | Una página, inglés y español; se enlaza según el idioma del sitio. |

## Tamaños de pantalla (hero)

| Ancho | Diseño |
| --- | --- |
| < 900px | Móvil: todo apilado, la animación debajo de los botones. |
| 900–1279px | Animación abajo a la derecha. **Juan aprobó así tablet y 1028: no cambiar.** |
| ≥ 1280px | Animación a la derecha, centrada a la altura del nombre. |
| > 1440px | Todo el sitio crece con la ventana (la raíz `font-size` escala). |

Ver [[lecciones/Línea alineada con el nombre|Línea alineada con el nombre]] y [[lecciones/Probar pantallas grandes|Probar pantallas grandes]].

## Accesibilidad

- Sin scroll horizontal desde 320px. Todo funciona con teclado y con foco visible dorado.
- Movimiento reducido muestra el estado final.
- Enlaces directos (`/#contact`) llevan a la sección correcta.
