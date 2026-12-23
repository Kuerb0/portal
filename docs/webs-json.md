# `webs.json`: una entrada por tarjeta

Es la única fuente de las tarjetas. La portada enseña las que llevan `destacada`; el resto se conserva y sale al buscar. También lo leen las apps instaladas para saber si hay versión nueva: no cambies un `id`, ni el `texto` «Windows» de una descarga, ni el formato de `version`.

| Campo | Para qué |
|---|---|
| `id`, `titulo`, `tipo` (`web`, `app`, `repo`) | identidad; `id` único |
| `seccion` (`webs`, `apps`, `github`) y `orden` | dónde sale; de 10 en 10 para poder meter una entre dos |
| `destacada` | número: sale en la portada, de menor a mayor. Sin él, solo al buscar |
| `icono` | uno de los de `ICONOS` en `portal.js` (avion, grafico, euro, funciones, codigo, apps, calendario, apagar, nota) |
| `descripcion` | la larga, en «Más sobre…» y en la búsqueda; cada `\n` empieza un párrafo |
| `resumen` | tres líneas sencillas bajo el título; **máximo 130 caracteres** |
| `url`, `estado` | si `url` está vacío y no es una app, sale «En preparación» |
| `etiquetas` | palabras clave del buscador (no se ven) |
| `imagen` / `imagenes`, `icono_img`, `icono_app` | miniatura e iconos; cada `.jpg` con su `.webp` |
| `imagenes_oscuro` | las mismas capturas en tema oscuro, en el mismo orden y número que `imagenes`; se ve el juego del tema del visitante |
| `pies` | comentario visible bajo cada captura, uno por imagen y en el mismo orden; dice solo lo que se ve en ella |
| `puntos` | lista «Qué puedes hacer» de la tarjeta: de 3 a 5 frases cortas |
| `nota_imagen` | aviso bajo la captura (p. ej., que los datos son inventados) |
| `version`, `descargas` | apps: `{texto, archivo, bytes, sha256}`; la huella se ve en la tarjeta; `.exe`/`.bat`/`.msi`/`.apk` son la acción principal |
| `version_web` | dirección de la versión web de una app; da el botón «Probar en la web» |
| `privacidad` | qué envía o publica la app, dónde y quién lo ve; que lo diga el código, no la intención |
| `autoria`, `sin_descarga` | proyecto compartido y motivo por el que no hay descarga |
| `novedades`, `requisitos` | una o dos frases al ampliar la tarjeta |
| `flujograma`, `guia` | rutas `flujogramas/<id>.svg` y `guias/<id>.pdf`; dan los botones «Esquema» y «Guía» |
| `abrir`, `instalar` | enlace de apertura y envoltorio instalable |

## Actualizar una app tras una release
1. `gh release view <etiqueta> -R Kuerb0/descargas --json assets` para ver `size` y `digest` (la huella, tras `sha256:`) de cada fichero.
2. Editar `version`, `descargas[].bytes`, `descargas[].sha256` (y `archivo` si cambió el nombre) y `novedades`.
3. `python herramientas/comprobar.py --rapido` y, si cambió una descarga, `python herramientas/comprobar.py` entero (mira la Release con `gh`).
4. Commit y push a `main`: Pages publica solo.
