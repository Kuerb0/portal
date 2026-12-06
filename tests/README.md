# tests/

Pruebas de fuera de la página.

| Qué | Para qué |
|---|---|
| `test_documentacion.py` | CLAUDE.md con índice de `docs/`, README con flujograma por carpeta, `docs/flujograma.md` y nada privado en los `.md`; acaba en `TEST OK` |

```mermaid
flowchart LR
    T[test_documentacion.py] --> C[CLAUDE.md e índice de docs]
    T --> R[README con flujograma<br/>en cada carpeta]
    T --> F[docs/flujograma.md]
    T --> P[nada privado en los md]
```
