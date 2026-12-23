# Probar, publicar y comprobar

## Probar en local
`python -m http.server 8000` y abre `http://localhost:8000`. No hay buscador en la portada; una dirección con `?q=vuelos` (la que usa `404.html`) enseña todas las tarjetas que casan.

## Publicar
GitHub Pages: `Settings → Pages → Deploy from a branch → main / (root)`. El fichero `.nojekyll` evita que GitHub procese la carpeta. Se publica al hacer push a `main`, pase o no la comprobación.

`.github/workflows/comprobar.yml` ejecuta `comprobar.py` y `tests/test_documentacion.py` en cada push y pull request. Solo lee el repositorio; las acciones van fijadas por commit.

## `herramientas/comprobar.py`
Un solo comando (`--rapido`: sin red ni navegador). Falla si:
- `estilo.css` tiene llaves sin cerrar o una sección `/* ---- …` dentro de otra regla;
- `webs.json` no es válido, falta un campo obligatorio, un `id` se repite, un resumen pasa de 130 caracteres, una ruta no existe, a una captura le falta su `.webp`, o `imagenes` e `imagenes_oscuro` no tienen el mismo número;
- una descarga no está en su Release o su tamaño o su huella no coinciden con `bytes` y `sha256` (usa `gh`);
- una página no lleva CSP o la huella de un `<script>` en línea no es la suya;
- una `<img>` no tiene `alt`;
- hay un fichero de más de 200 KB al que no se refiere nadie;
- falla la prueba de humo.

## Prueba de humo
`python herramientas/humo.py [etiqueta]` sirve la carpeta, abre la página con Edge sin ventana a 1400 px (oscuro, claro y con movimiento reducido), 768 px y 375 px y falla si hay desbordamiento horizontal, si no salen las cuatro tarjetas (`TARJETAS`), si un botón se parte o se corta, si una fila no alinea título, resumen, insignia y acciones o si el visor de flujogramas se ve. También abre `inicio/`, `vuelos/`, `finanzas/`, `guias/` y `404.html`, y falla si en cualquier página hay un error de JavaScript, un recurso que no carga o un bloqueo de la CSP. Deja capturas en `herramientas/capturas/<etiqueta>/` (fuera de git).

## Imágenes
- Portadas (`img/galeria/<n>-portada.jpg`, la primera imagen de cada app destacada): `python herramientas/portadas.py`; las frases y colores están en su lista `PORTADAS`. Después van los pasos, `<n>-paso-1..4.jpg` (1600×900), con el pie numerado.
- WebP: tras añadir o cambiar una captura, `python herramientas/webp.py`.
- Imagen para compartir (`img/og.jpg`, 1200×630): `python herramientas/og.py`; rehacerla si cambian el nombre, el lema o las capturas.

## Colores
`estilo.css` tiene un solo juego de variables al principio: cada color es `light-dark(claro, oscuro)`. `fondo.js` lee los colores ya resueltos: no hace falta tocarlo al cambiar la paleta.
