# Instalable y sin red

## Envoltorios instalables
`vuelos/` es una página mínima que muestra la app de Streamlit a pantalla completa y la hace instalable en el móvil (`manifest.webmanifest`, `sw.js` e iconos PNG). La app sigue en su dirección; esto solo la enmarca. Cambiar la dirección = `URL_APP` en `vuelos/index.html`.

`finanzas/` es igual (copiar la carpeta, cambiar `URL_APP`, textos, manifiesto e iconos). `instalar.js` da el botón y el aviso de instalación en los envoltorios; también lo carga la web de Comidas, que está en otro repositorio.

`inicio/` es el envoltorio instalable del propio portal (muestra `../` en un marco). La raíz (`/portal/`) no lleva manifiesto, así los ámbitos de todas las apps instalables quedan al mismo nivel.

## Sin red y sin JavaScript
`sw.js` sirve «red primero» y guarda solo respuestas buenas (200 y del propio sitio; nunca un 404 o un 500): la página abre sin conexión con lo último que se vio y los cambios llegan solos (`V` solo se sube para tirar la copia entera; cada app borra solo sus cachés con su prefijo). Si no carga `webs.json`, o no hay JavaScript, sale un enlace a las descargas de GitHub (y, sin JavaScript, a Viajes en versión web).

## Páginas sueltas
- `404.html`: la da GitHub Pages para una dirección que no existe, con buscador (manda a `/portal/?q=…`).
- `sitemap.xml`: el portal y el índice de guías. No hay `robots.txt` (solo se lee en la raíz del dominio, que no es este repositorio).
