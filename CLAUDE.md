# Portal: reglas del proyecto

Escaparate de Mario Espinosa, estático (GitHub Pages: `https://kuerb0.github.io/portal/`). La portada enseña solo las tarjetas con `destacada` (hoy Visualizador, Viajes, Clawd y Consumo); las demás siguen en `webs.json` y salen al buscar. Sin dependencias ni paso de compilación: `index.html` + `estilo.css` + `tema.js` + `portal.js` + `webs.json`.

## Reglas
- **Para añadir o cambiar una tarjeta solo se edita `webs.json`** (campos y reglas en `docs/webs-json.md`). No se toca `portal.js` para eso.
- **Antes de publicar**: `python herramientas/comprobar.py` (con `--rapido` solo ficheros). Si `webs.json` o los iconos cambian, ejecútalo entero (usa `gh` y Edge). GitHub lo repite en cada push (`.github/workflows/comprobar.yml`), pero no frena la publicación.
- **Cada release de una app obliga a retocar su tarjeta**: `version`, `bytes` y `sha256` de cada descarga (los de la Release: `gh release view <etiqueta> -R Kuerb0/descargas --json assets`, campos `size` y `digest`) y `novedades`. Las apps instaladas leen `webs.json` para actualizarse: con una huella vieja rechazan la descarga.
- **Sin dependencias**: nada de CDN ni de npm. La CSP va en un `<meta>` de cada página y solo deja lo propio: nada de `style=""` ni `onclick`; si cambias un `<script>` en línea, `comprobar.py` te da su huella nueva. `sw.js` es «red primero»: solo se sube `V` para tirar la copia entera.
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
- Ojo: `instalar.js` lo carga también la web de Comidas, que está en otro repositorio: no lo borres ni lo muevas.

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
