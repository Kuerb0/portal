# docs/

Documentación temática. `CLAUDE.md` de la raíz es el índice para Claude; esto es para humanos.

| Qué | Para qué |
|---|---|
| `webs-json.md` | campos de cada tarjeta y cómo se actualiza una versión |
| `publicar-y-comprobar.md` | probar, publicar, comprobar, humo, WebP e imagen para compartir |
| `guias-y-flujogramas.md` | guías PDF y flujogramas SVG |
| `instalable-y-sin-red.md` | envoltorios, service worker y páginas sueltas |
| `flujograma.md` | cuatro diagramas del conjunto |

```mermaid
flowchart LR
    C[CLAUDE.md<br/>índice] --> D[docs/*.md]
    D --> F[flujograma.md<br/>para humanos]
    D --> T[temas:<br/>webs, publicar, guías, instalable]
```
