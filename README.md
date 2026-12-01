# Tec360 · Lanzamiento de marca

Presentación web para el evento de lanzamiento de la marca Tec360 (Vicepresidencia de Aprendizaje para el Futuro, VPAF). Está hecha con Vite, TypeScript y GSAP, sin framework de UI. Cada slide se diseña en un escenario fijo de 1920×1080 que se escala para caber en cualquier pantalla sin deformarse.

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
- Los datos entre corchetes (`[Fecha del evento]`, `[Zona del salón]`) son pendientes. Se cambian una sola vez en el objeto `event`, al inicio del archivo.
- Después de editar, corre `npm run spell` para confirmar que no haya errores de ortografía.

## Cambiar las fotos de la línea del tiempo

1. Copia las imágenes a `public/assets/timeline/` (por ejemplo `1943.jpg`). Se recomienda una proporción horizontal de unos 260×170 px o mayor.
2. En `src/content.ts`, dentro de `lineaTiempo.milestones`, escribe la ruta en `photo` y una descripción en `photoAlt`:

   ```ts
   { year: '1943', text: 'Nace el Tecnológico de Monterrey.', photo: '/assets/timeline/1943.jpg', photoAlt: 'Campus en 1943' },
   ```

Mientras `photo` esté vacío, se muestra el marco punteado «[Foto de archivo]».

> Los archivos de `/assets/` se guardan en caché por un año. Si reemplazas una foto ya publicada, usa un nombre de archivo nuevo (por ejemplo `1943-v2.jpg`).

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

## Publicación en Cloudflare

El repositorio funciona con los dos caminos que ofrece Cloudflare. Elige solo uno.

**Opción A · Pages (recomendada)**: Workers & Pages → Create → pestaña **Pages** → Connect to Git.

- Framework preset: `None`
- Build command: `npm run build`
- Build output directory: `dist`
- Variable de entorno: `NODE_VERSION` = `22`

Pages ignora `wrangler.toml` (no tiene `pages_build_output_dir`) y usa estos valores del panel.

**Opción B · Workers**: Workers & Pages → Create → **Import a repository**.

- Nombre del proyecto: `tec360-lanzamiento` (debe coincidir con `name` en `wrangler.toml`)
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
