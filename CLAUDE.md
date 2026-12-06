# Portal: reglas del proyecto

Página central, estática (GitHub Pages: `https://kuerb0.github.io/portal/`), con una tarjeta por cada web, app y repositorio de Mario. Sin dependencias ni paso de compilación: `index.html` + `estilo.css` + `portal.js` + `webs.json`. Siempre encendida (las apps de Streamlit se duermen; esta no).

## Reglas
- **Para añadir o cambiar una tarjeta solo se edita `webs.json`** (campos y reglas en `docs/webs-json.md`). No se toca `portal.js` para eso.
- **Antes de publicar**: `python herramientas/comprobar.py` (con `--rapido` solo ficheros). Si `webs.json` o los iconos cambian, ejecútalo entero (usa `gh` y Edge).
- **Cada release de una app obliga a retocar su tarjeta**: `version`, `bytes` de la descarga (los de la Release: `gh release view <etiqueta> -R Kuerb0/descargas --json assets`) y `novedades`. Si no, `comprobar.py` falla o el portal muestra una versión vieja.
- **Sin dependencias**: nada de CDN ni de npm. `sw.js` es «red primero»: los cambios llegan solos; solo se sube `V` para tirar la copia entera.
- **Nada privado**: es un sitio público. Ni tokens, ni correos reales, ni rutas de OneDrive, ni datos personales en `webs.json`, guías, capturas ni `.md`.
- **Capturas**: cada `img/<n>.jpg` lleva su `<n>.webp` (`python herramientas/webp.py`); un fichero de más de 200 KB al que no se refiere nadie hace fallar la comprobación.
- No borres ficheros ni PDF de `guias/` sin preguntar; `herramientas/capturas/` y `__pycache__/` están fuera de git.
- Los README y flujogramas de cada carpeta son para humanos: no los leas salvo que te lo pidan.

## Ojo
- Ojo: la raíz `/portal/` no lleva manifiesto; el portal instalable es `inicio/`. Los ámbitos de todas las apps instalables (`vuelos/`, `finanzas/`, `inicio/`…) deben quedar al mismo nivel.
- Ojo: `404.html` redirige búsquedas a `/portal/?q=…`; no cambies el formato del parámetro sin tocarlo.
- Ojo: los envoltorios se copian de `vuelos/` (cambiar `URL_APP`, textos, manifiesto e iconos); un cambio en uno suele hacer falta en los demás.
- Ojo: los flujogramas SVG de `flujogramas/` se generan (`generar_flujogramas.py`, excepto el de Viajes, que viene del repo de la app); no los edites a mano.
- Ojo: las guías PDF se hacen con `python guias/construir.py [id]` a partir de `guias/src/<id>.md` y necesitan Edge; `guias/index.html` se rehace solo.
- Ojo: la comprobación de hoy ya falla en dos cosas ajenas a este reordenamiento (resumen de `consumo` de 165 caracteres y `gestoralarmas` sin imagen): arréglalas al tocar esas tarjetas.

## Comandos (desde la raíz)
- Probar: `python -m http.server 8000` → `http://localhost:8000`.
- Comprobar: `python herramientas/comprobar.py` (o `--rapido`); prueba de humo suelta: `python herramientas/humo.py [etiqueta]`.
- Documentación: `python tests/test_documentacion.py` (acaba en `TEST OK`).

## Documentos (`docs/`)
Lee con `Read` el documento ANTES de tocar ese tema; si cruza varios, lee todos. No se importan solos.
- `docs/webs-json.md`: campos de cada tarjeta, secciones, descargas y cómo se actualiza una versión.
- `docs/publicar-y-comprobar.md`: probar, publicar en Pages, `comprobar.py`, humo, WebP y la imagen para compartir.
- `docs/guias-y-flujogramas.md`: guías PDF, flujogramas SVG y el visor.
- `docs/instalable-y-sin-red.md`: envoltorios instalables, `sw.js`, `inicio/`, `404.html`.
- `docs/flujograma.md`: cuatro diagramas, **para humanos**; si cambia quién lee o escribe qué, actualízalo.
- `README.md` de la raíz conserva la descripción completa (para humanos).
