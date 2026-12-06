# Portal

Página central, estática, donde están todas las webs. Siempre encendida (las apps de Streamlit se duermen; esta no).

- `webs.json`: una entrada por web (título, icono —nombre de uno de los de `ICONOS` en `portal.js`: avion, grafico, euro, funciones, codigo, apps, calendario, apagar, nota—, descripción (la larga: no se ve en la tarjeta, solo sirve para la búsqueda), `resumen` (tres líneas sencillas bajo el título), `url` y `estado`). **Para añadir una web, solo se edita este fichero.** Si `url` está vacío (y no es una app), la tarjeta sale como «En preparación».
  - `seccion` (`webs`, `apps` o `github`; los títulos y la nota de cada sección están en `SECCIONES`, en `portal.js`) y `orden` (número: las tarjetas salen de menor a mayor; de 10 en 10 para poder meter una entre dos).
  - `etiquetas`: palabras clave para el buscador (no se ven). El buscador mira título, descripción, resumen, plataforma y etiquetas, sin tildes ni mayúsculas. Los filtros (Todo · Web · Windows · Android · Con vídeo) salen solos de `tipo` y `descargas`. La búsqueda y el filtro quedan en la dirección (`#q=vuelos&f=android`) para poder compartirlos; «/» lleva al buscador.
  - Apps: `version` (sale en la barra de ventana de la miniatura y en el botón de descarga) y `descargas`, una lista de `{texto, archivo, bytes}`. Los `.exe`/`.bat`/`.msi` y los `.apk` son la acción principal («Descargar para Windows», «Android»), con versión y tamaño (`bytes`, el de la Release: `gh release view <etiqueta> -R Kuerb0/descargas --json assets`). Lo demás (el tráiler) sale como botón secundario con su `texto`.
  - `novedades` y `requisitos` (opcionales, una o dos frases): salen, con la `descripcion` completa y los enlaces a la Release y al código, al ampliar la tarjeta (clic en la captura o en «Ampliar»).
  - Orden de cada tarjeta: miniatura, título, resumen, insignia (solo si hay algo que decir) y acciones abajo: la principal rellena y las secundarias (Tráiler, Esquema, Guía, GitHub) con borde fino.
- `index.html`, `estilo.css`, `portal.js`: la página (buscador, tema claro/oscuro, tarjetas). Sin dependencias ni paso de compilación.

## Probar en local

```bash
python -m http.server 8000
```

y abrir <http://localhost:8000>.

## Publicar

GitHub Pages: en el repositorio, *Settings → Pages → Deploy from a branch → `main` / `(root)`*. El fichero `.nojekyll` evita que GitHub procese la carpeta.

## Webs instalables (envoltorios)

`vuelos/` es una página mínima que muestra la app de Streamlit de Vuelos a pantalla completa y la hace instalable en el móvil
(`manifest.webmanifest`, `sw.js` e iconos PNG). La app sigue en su dirección de Streamlit; esto solo la enmarca. Para cambiar
la dirección de la app, editar `URL_APP` en `vuelos/index.html`. Dirección: <https://kuerb0.github.io/portal/vuelos/>.

Los envoltorios de estadistica/ y inanzas/ son iguales que el de uelos/ (copiar la carpeta, cambiar URL_APP, los textos, el manifiesto y los iconos). instalar.js da el botón y el aviso de instalación; el portal muestra la sección «Instálame» y es instalable (manifest.webmanifest, sw.js).

`inicio/` es el envoltorio instalable del propio portal (muestra `../` en un marco y tiene su manifiesto, icono y service worker). La raíz (`/portal/`) ya no lleva manifiesto: así los ámbitos de todas las apps instalables quedan al mismo nivel.

## Flujogramas de las apps de escritorio

Las tarjetas con `"flujograma": "flujogramas/<app>.svg"` en `webs.json` llevan el botón «Esquema»: despliega el esquema en la tarjeta y «Ampliar» lo abre en un visor con zoom y arrastre. El de Viajes (App) es el `Flujograma.svg` de su repositorio; los demás se generan con `python herramientas/generar_flujogramas.py` (cada app se describe en `APPS`, dentro de ese fichero: columnas de cajas y flechas).

El botón «Guía» sale con `"guia": "guias/<id>.pdf"` en `webs.json` y abre en otra pestaña la documentación completa de la app, con portada, índice y números de página. Los PDF se hacen con `python guias/construir.py [id]` a partir de `guias/src/<id>.md` (con imágenes en `guias/img/`; hace falta Edge, `markdown`, `PyMuPDF` y `websocket-client`).

## Comprobaciones

Antes de publicar:

```bash
python herramientas/comprobar.py
```

Falla si `estilo.css` tiene llaves sin cerrar o una sección (`/* ---- …`) ha quedado dentro de otra regla (como pasó con la regla `prefers-reduced-motion` cortada), si `webs.json` no es válido o le falta un campo, si un resumen pasa de 130 caracteres, si una ruta no existe, si una descarga no está en su Release o su tamaño no coincide con `bytes` (usa `gh`), si una `<img>` no tiene `alt` o si hay un fichero de más de 200 KB al que no se refiere nadie. Después pasa la prueba de humo. Con `--rapido` solo mira los ficheros (sin red ni navegador).

La prueba de humo (`python herramientas/humo.py [etiqueta]`) sirve la carpeta en local, abre la página con Edge sin ventana a 1400 px (oscuro, claro y con movimiento reducido), 768 px y 375 px, y falla si hay desbordamiento horizontal, si no salen las 14 tarjetas, si algún botón se parte o se corta, si una fila de tarjetas no alinea título, resumen, insignia y acciones, si «Instálame» pierde el borde o si el visor de flujogramas se ve. Deja capturas de página entera en `herramientas/capturas/<etiqueta>/` (fuera de git).

## Colores

`estilo.css` tiene un solo juego de variables al principio: cada color es `light-dark(claro, oscuro)` y lo elige `color-scheme` (el del sistema o, si se ha pulsado el botón de tema, `data-tema` en `<html>`). Radios: `--r-s`, `--r-m` y `--r-l`. `fondo.js` lee los colores ya resueltos, así que no hace falta tocarlo al cambiar la paleta.

## Imagen para compartir

`img/og.jpg` (1200×630) es la que sale al compartir el portal en redes y mensajería. Se hace con `python herramientas/og.py` (cuervo, título, recuento de proyectos y cuatro capturas, fotografiados con Edge sin ventana). Volver a hacerla si cambian las capturas o el número de proyectos.

## Capturas en WebP

Las tarjetas piden `img/<nombre>.webp` y usan el `.jpg` de respaldo (`<picture>`). Tras añadir o cambiar una captura, `python herramientas/webp.py` hace su WebP (pesan la mitad); `comprobar.py` avisa si falta alguna.

## Sin red y sin JavaScript

`sw.js` sirve «red primero» y guarda cada respuesta buena, así que la página abre sin conexión con lo último que se vio y los cambios llegan solos: no hace falta subir `V` al publicar (solo para tirar la copia entera). Si no se puede cargar `webs.json`, o no hay JavaScript, salen enlaces directos a las tres webs y al GitHub.

## Páginas sueltas

- `404.html`: la que da GitHub Pages para una dirección que no existe, con buscador (manda a `/portal/?q=…`) y vuelta al portal. Si la dirección lleva «logeador», enlaza a la guía nueva de Administrador de Tareas+.
- `guias/index.html`: la lista de las 12 guías con páginas y tamaño. La rehace `python guias/construir.py` al terminar; `python guias/construir.py --indice` solo rehace la lista.
- `sitemap.xml`: el portal y el índice de guías, para darlo de alta a mano en Search Console si se quiere. No hay `robots.txt`: los buscadores solo lo leen en la raíz del dominio (`kuerb0.github.io/robots.txt`), que no es este repositorio.

## Cómo encaja

| Qué | Para qué |
|---|---|
| `webs.json` | una entrada por tarjeta (lo único que se edita para añadir una web) |
| `index.html`, `estilo.css`, `portal.js`, `fondo.js` | la página |
| `guias/`, `flujogramas/` | PDF y esquemas de las apps |
| `vuelos/`, `finanzas/`, `inicio/` | envoltorios instalables |
| `herramientas/` | comprobaciones y generadores |
| `docs/` | documentación temática y flujogramas |

```mermaid
flowchart LR
    W[webs.json] --> P[portal.js] --> T[tarjetas en index.html]
    H[herramientas/comprobar.py] -->|antes de publicar| W
    T --> G[GitHub Pages]
```
