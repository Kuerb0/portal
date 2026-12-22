# Portal

Escaparate de los proyectos de Mario Espinosa: <https://kuerb0.github.io/portal/>. Es una página estática en GitHub Pages, sin dependencias ni paso de compilación.

La portada enseña cuatro proyectos: Visualizador de datos, Viajes, Clawd y Consumo. Las demás webs y apps siguen en `webs.json`, con sus guías y capturas, y salen al buscar (`?q=…`).

## Probar en local

```bash
python -m http.server 8000
```

y abrir <http://localhost:8000>.

## Cambiar una tarjeta

Solo se edita `webs.json`. Los campos y los pasos tras publicar una versión están en [docs/webs-json.md](docs/webs-json.md). Cada descarga lleva su tamaño y su huella SHA-256, que se ve en la tarjeta.

## Comprobar

```bash
python herramientas/comprobar.py
```

Mira los ficheros, compara cada descarga con su Release (tamaño y huella) y abre las páginas con Edge en ordenador, tableta y móvil. Con `--rapido` solo mira los ficheros. GitHub lo repite en cada push. El detalle está en [docs/publicar-y-comprobar.md](docs/publicar-y-comprobar.md).

## Publicar

GitHub Pages publica la rama `main` desde la raíz (*Settings → Pages → Deploy from a branch → `main` / `(root)`*). El fichero `.nojekyll` evita que GitHub procese la carpeta.

## Seguridad

- Cada página lleva una política de seguridad de contenido (CSP) que solo deja cargar lo propio. Los envoltorios permiten además el marco de su app.
- `sw.js` sirve «red primero» y nunca guarda respuestas de error.
- El repositorio es público: ni tokens, ni correos, ni datos personales.

## Qué hay en cada sitio

| Qué | Para qué |
|---|---|
| `webs.json` | una entrada por tarjeta |
| `index.html`, `estilo.css`, `tema.js`, `portal.js`, `fondo.js` | la página |
| `guias/`, `flujogramas/` | PDF y esquemas de las apps |
| `vuelos/`, `finanzas/`, `inicio/` | envoltorios instalables ([docs/instalable-y-sin-red.md](docs/instalable-y-sin-red.md)) |
| `instalar.js` | botón de instalar; también lo usa la web de Comidas |
| `404.html` | página de error con buscador |
| `herramientas/` | comprobaciones y generadores |
| `docs/` | documentación temática |

```mermaid
flowchart LR
    W[webs.json] --> P[portal.js] --> T[tarjetas en index.html]
    H[herramientas/comprobar.py] -->|en local y en cada push| W
    T --> G[GitHub Pages]
```
