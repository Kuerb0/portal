# guias/

Guías PDF de las apps (botón «Guía»). Se construyen desde `src/`.

| Qué | Para qué |
|---|---|
| `src/<id>.md` | texto de cada guía |
| `img/` | imágenes de las guías |
| `construir.py` | hace los PDF y `index.html` (hace falta Edge) |
| `index.html` | lista de guías con páginas y tamaño |

```mermaid
flowchart LR
    S[src/id.md + img/] --> K[construir.py]
    K --> P[id.pdf]
    K --> I[index.html]
    P --> W[webs.json: guia]
```
