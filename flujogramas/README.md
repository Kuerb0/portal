# flujogramas/

Esquemas SVG de las apps; salen en el botón «Esquema» de cada tarjeta. No se editan a mano.

| Qué | Para qué |
|---|---|
| `<app>.svg` | esquema de la app (el de Viajes viene del repositorio de la app) |

```mermaid
flowchart LR
    G[herramientas/generar_flujogramas.py] --> S[flujogramas/*.svg]
    S --> W[webs.json: flujograma]
    W --> B[botón Esquema]
```
