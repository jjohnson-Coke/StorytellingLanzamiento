# TEC360 · Lanzamiento de marca

Presentación web para el evento de lanzamiento de la marca TEC360 (Vicepresidencia de Aprendizaje para el Futuro, VPAF). Está hecha con Vite, TypeScript y GSAP, sin framework de UI. Cada slide se diseña en un escenario fijo de 1920×1080 que se escala para caber en cualquier pantalla sin deformarse.

## Correrlo localmente

Requiere Node 22 o superior (ver `.nvmrc`).

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (por lo general http://localhost:5173).

Otros comandos:

| Comando | Qué hace |
| --- | --- |
| `npm run build` | Revisa los tipos y genera la versión final en `dist/` |
| `npm run preview` | Sirve localmente la versión de `dist/` |
| `npm run spell` | Revisa la ortografía de `src/` con cspell (diccionario español) |
| `npm run deploy` | Publica manualmente en Cloudflare Workers con Wrangler |
| `npm run deploy:pages` | Publica manualmente en un proyecto de Cloudflare Pages |

## Editar textos

Todo el contenido está en **`src/content.ts`**. Cambia los textos ahí sin tocar el diseño.

- Los fragmentos escritos como `c('texto')` se pintan en cian.
- La fecha del evento se cambia una sola vez en el objeto `event`, al inicio del archivo.
- Después de editar, corre `npm run spell` para confirmar que no haya errores de ortografía.

## Cambiar los íconos de la línea del tiempo

Cada hito de `lineaTiempo.milestones` en `src/content.ts` tiene un campo `icon`. Los íconos disponibles (`landmark`, `laptop`, `smile`, `live`, `cube`, `users`) están en `TIMELINE_ICONS`, dentro de `src/art.ts`. Para agregar uno nuevo, añade su trazo SVG (24×24, estilo línea) a ese objeto y su nombre al tipo `TimelineIcon`.

El hito destacado (`highlight: true`) muestra el logo TEC360 en lugar de un ícono.

## Mascota

Coloca la imagen recortada con fondo transparente en **`public/assets/mascota.png`**. El build la detecta solo. Mientras no exista, se usa la ilustración provisional `public/assets/mascota.svg`.

## Atajos de teclado

| Tecla | Acción |
| --- | --- |
| → · Espacio · PageDown · Enter | Siguiente paso o slide |
| ← · PageUp · Backspace | Paso o slide anterior |
| Home / End | Primera / última slide |
| 1 – 9 | Saltar a esa slide |
| F | Pantalla completa (entrar o salir) |

También puedes:
- Hacer clic en la mitad derecha del escenario para avanzar o en la izquierda para retroceder.
- Deslizar el dedo en pantallas táctiles.
- Usar los puntitos de abajo para ir a cualquier slide.

La URL guarda la slide actual (`#/5`), así que puedes compartirla o recargar sin perder tu lugar.

En la slide 11 (la revelación), el primer avance dispara el desbloqueo de la marca y el siguiente pasa a la slide 12. Al retroceder, el desbloqueo se oculta antes de regresar a la slide 10.

En pantalla completa, los controles se ocultan tras 2.5 s sin mover el mouse.

## Versión móvil

La misma liga funciona en computadora y en celular:

- **Pantalla o proyector (horizontal):** escenario de 1920×1080.
- **Celular en vertical:** cambia solo a un diseño vertical de 900×1600, con textos más grandes y cada slide reacomodada (línea del tiempo vertical, islas en cuadrícula, tarjetas apiladas).
- Si giras el celular, cambia de diseño sin perder la slide ni el paso en el que vas.

En el celular se avanza deslizando el dedo o tocando la mitad derecha o izquierda de la pantalla. Los estilos de la versión móvil están al final de `src/styles.css`, en el bloque `.is-portrait`.

## Publicación en Cloudflare

El repositorio funciona con los dos caminos que ofrece Cloudflare. Elige solo uno.

**Opción A · Pages**: Workers & Pages → Create → pestaña **Pages** → Connect to Git.

- Framework preset: `None`
- Build command: `npm run build`
- Build output directory: `dist`
- Variable de entorno: `NODE_VERSION` = `22`

Pages ignora `wrangler.toml` (no tiene `pages_build_output_dir`) y usa estos valores del panel.

**Opción B · Workers (la que está en uso)**: Workers & Pages → Create → **Import a repository**.

- Nombre del proyecto: `storytellinglanzamiento` (coincide con `name` en `wrangler.toml`)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

En ambos casos, cada push a `main` se publica solo. `public/_headers` define la caché larga para `/assets/*` y cabeceras de seguridad básicas.

## Estructura

```
src/
  content.ts   ← todos los textos y datos
  slides.ts    ← maquetado y animaciones de cada slide
  art.ts       ← ilustraciones SVG (anillo, íconos, avatares, estaciones)
  main.ts      ← navegación, escalado, pantalla completa
  styles.css   ← sistema visual
public/
  assets/      ← mascota y fotos de la línea del tiempo
  _headers     ← cabeceras para Cloudflare Pages
```
