# Guías PDF y flujogramas

## Flujogramas
Las tarjetas con `"flujograma": "flujogramas/<app>.svg"` llevan el botón «Esquema»: despliega el esquema y «Ampliar» lo abre en un visor con zoom y arrastre. El de Viajes es el `Flujograma.svg` del repositorio de la app; los demás salen de `python herramientas/generar_flujogramas.py` (cada app se describe en `APPS`, dentro de ese fichero: columnas de cajas y flechas). No se editan a mano.

## Guías
El botón «Guía» sale con `"guia": "guias/<id>.pdf"` y abre la documentación completa de la app (portada, índice y números de página). Los PDF se hacen con `python guias/construir.py [id]` a partir de `guias/src/<id>.md` (imágenes en `guias/img/`). Hace falta Edge, `markdown`, `PyMuPDF` y `websocket-client`.

- `python guias/construir.py --indice` solo rehace `guias/index.html` (la lista de guías con páginas y tamaño).
- Hoy hay 12 guías; añadir una = su `.md` en `guias/src/`, su `guia` en `webs.json` y construirla.
