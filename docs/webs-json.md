# `webs.json`: una entrada por tarjeta

Es la única fuente de las tarjetas. Hoy hay 15 (3 webs, 11 apps, 1 repositorio de GitHub).

| Campo | Para qué |
|---|---|
| `id`, `titulo`, `tipo` (`web`, `app`, `repo`) | identidad; `id` único |
| `seccion` (`webs`, `apps`, `github`) y `orden` | dónde sale; de 10 en 10 para poder meter una entre dos |
| `icono` | uno de los de `ICONOS` en `portal.js` (avion, grafico, euro, funciones, codigo, apps, calendario, apagar, nota) |
| `descripcion` | la larga; no se ve en la tarjeta (solo búsqueda y ampliar) |
| `resumen` | tres líneas sencillas bajo el título; **máximo 130 caracteres** |
| `url`, `estado` | si `url` está vacío y no es una app, sale «En preparación» |
| `etiquetas` | palabras clave del buscador (no se ven) |
| `imagen` / `imagenes`, `icono_img`, `icono_app` | miniatura y iconos; cada `.jpg` con su `.webp` |
| `version`, `descargas` | apps: `{texto, archivo, bytes}`; `.exe`/`.bat`/`.msi`/`.apk` son la acción principal |
| `novedades`, `requisitos` | una o dos frases al ampliar la tarjeta |
| `flujograma`, `guia` | rutas `flujogramas/<id>.svg` y `guias/<id>.pdf`; dan los botones «Esquema» y «Guía» |
| `abrir`, `instalar` | enlace de apertura y envoltorio instalable |

## Actualizar una app tras una release
1. `gh release view <etiqueta> -R Kuerb0/descargas --json assets` para ver el tamaño en bytes de cada fichero.
2. Editar `version`, `descargas[].bytes` (y `archivo` si cambió el nombre) y `novedades`.
3. `python herramientas/comprobar.py --rapido` y, si cambió una descarga, `python herramientas/comprobar.py` entero (mira la Release con `gh`).
4. Commit y push: Pages publica solo.

## Pendiente conocido
La versión y los bytes de varias apps no se han vuelto a mirar desde noviembre (por ejemplo `viajes-app`, `finanzas-app`): comprobar contra sus Releases antes de dar el portal por al día.
