# Estante

Landing page con una biblioteca personal de libros: guardas los que ya has leído y los que quieres leer, los puntúas de 1 a 5 estrellas y les añades un comentario. Proyecto de la misión de Tailwind CSS (Web Development I, U-tad).

## Qué hace

- Estantería interactiva: añadir, editar y eliminar libros.
- Dos estados por libro (leído / por leer), que se cambian con un clic.
- Puntuación con estrellas directamente desde la tarjeta.
- Comentario personal por libro.
- Filtros por estado y contadores.
- Los libros y el tema se guardan en `localStorage`.
- Modo claro y oscuro, con botón y respetando la preferencia del sistema.

## Tecnologías

- Vite (plantilla vanilla)
- Tailwind CSS v4 con `@tailwindcss/vite` (configuración CSS-first, sin `tailwind.config.js`)
- JavaScript sin frameworks
- Google Fonts: Newsreader, Plus Jakarta Sans y JetBrains Mono

## Cómo arrancarlo

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
index.html        Maquetación de la landing y del modal
src/style.css     Tailwind, tokens de @theme, modo oscuro y animación
src/main.js       Estantería, modal, filtros, tema y menú móvil
```

## Decisiones de diseño

- **Tokens semánticos.** En `@theme` defino colores por rol (`surface`, `surface-raised`, `line`, `muted`, `accent`, `positive`, `danger`...). El modo oscuro redefine esos mismos tokens en `.dark`, así que casi no hace falta repetir pares `dark:` en el HTML. Solo uso `dark:` en las sombras y en un botón.
- **Mobile-first.** Las clases sin prefijo son para móvil, y añado `sm:`, `md:` y `lg:` hacia arriba. Lo he revisado a 360, 768 y 1280 px.
- **Grid y Flexbox.** Grid para el hero de 12 columnas, la estantería, el bloque de características y los campos del formulario. Flexbox para la barra de navegación, los filtros y las filas de cada tarjeta.
- **Modo oscuro.** Variante `dark` basada en la clase `.dark` de `<html>`, con un script en el `<head>` para evitar el parpadeo al cargar.
- **Accesibilidad.** Foco visible común para todo, contraste revisado en los dos temas, `aria-label` en los botones de icono, `aria-pressed` en los filtros y en el botón de tema, y animación con `motion-safe:`.
- **Bonus.** La animación de entrada `shelf-rise` está definida con `@keyframes` dentro de `@theme` y se usa como utilidad (`animate-shelf-rise`).

## Capturas

![Modo claro](capturas/claro.png)
![Modo oscuro](capturas/oscuro.png)
![Móvil (360 px)](capturas/movil.png)

## Declaración de uso de IA

- Herramienta: Claude (Anthropic).
- Para qué la usé: me explicó cómo empezar el proyecto según el enunciado, revisó mi
  código contra la rúbrica (contraste, accesibilidad, tokens, menú móvil), generó las
  versiones corregidas de index.html, style.css y main.js, y redactó un borrador de
  este README.
- Prompts clave: (1) le pasé el enunciado de la misión y le pregunté cómo empezarlo y
  qué tenía que hacer; (2) le pasé mis archivos y el informe de corrección automática
  y le pedí qué mejorar y cómo quedaría corregido.
- Lo que hice yo: elegí la idea del producto (biblioteca para guardar leídos y por
  leer, con puntuaciones y comentarios), creé el proyecto con Vite, instalé Tailwind v4
  y fui integrando y aplicando los cambios en mi repositorio.
- Cómo lo verifiqué: comprobé la instalación con npm ls y pasé la corrección
  automática para ver qué fallaba y qué mejoraba.
