# herramientas/

Scripts de mantenimiento del portal (no se publican como página).

| Qué | Para qué |
|---|---|
| `comprobar.py` | todas las comprobaciones antes de publicar (`--rapido` sin red) |
| `humo.py` | prueba de humo con Edge sin ventana y capturas en `capturas/` (fuera de git) |
| `generar_flujogramas.py` | rehace los SVG de `flujogramas/` |
| `og.py` | rehace `img/og.jpg` |
| `webp.py` | hace el `.webp` de cada captura |

```mermaid
flowchart LR
    C[comprobar.py] --> H[humo.py]
    H --> CAP[capturas/<br/>fuera de git]
    G[generar_flujogramas.py] --> SVG[flujogramas/*.svg]
    O[og.py] --> IMG[img/og.jpg]
    W[webp.py] --> WP[img/*.webp]
```
