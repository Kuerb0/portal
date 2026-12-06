# Probar, publicar y comprobar

## Probar en local
`python -m http.server 8000` y abre `http://localhost:8000`. La búsqueda y el filtro quedan en la dirección (`#q=vuelos&f=android`); «/» lleva al buscador.

## Publicar
GitHub Pages: `Settings → Pages → Deploy from a branch → main / (root)`. El fichero `.nojekyll` evita que GitHub procese la carpeta. Se publica al hacer push a `main`.

## `herramientas/comprobar.py`
Un solo comando (`--rapido`: sin red ni navegador). Falla si:
- `estilo.css` tiene llaves sin cerrar o una sección `/* ---- …` dentro de otra regla;
- `webs.json` no es válido, falta un campo obligatorio, un `id` se repite, un resumen pasa de 130 caracteres, una ruta no existe, o a una captura le falta su `.webp`;
- una descarga no está en su Release o su tamaño no coincide con `bytes` (usa `gh`);
- una `<img>` no tiene `alt`;
- hay un fichero de más de 200 KB al que no se refiere nadie;
- falla la prueba de humo.

## Prueba de humo
`python herramientas/humo.py [etiqueta]` sirve la carpeta, abre la página con Edge sin ventana a 1400 px (oscuro, claro y con movimiento reducido), 768 px y 375 px y falla si hay desbordamiento horizontal, si no salen todas las tarjetas, si un botón se parte o se corta, si una fila no alinea título, resumen, insignia y acciones, si «Instálame» pierde el borde o si el visor de flujogramas se ve. Deja capturas en `herramientas/capturas/<etiqueta>/` (fuera de git).

## Imágenes
- WebP: tras añadir o cambiar una captura, `python herramientas/webp.py`.
- Imagen para compartir (`img/og.jpg`, 1200×630): `python herramientas/og.py`; rehacerla si cambian las capturas o el número de proyectos.

## Colores
`estilo.css` tiene un solo juego de variables al principio: cada color es `light-dark(claro, oscuro)`. `fondo.js` lee los colores ya resueltos: no hace falta tocarlo al cambiar la paleta.
