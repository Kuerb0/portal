# Flujogramas del portal

Para humanos. Cuatro vistas.

## 1. Cómo se pinta la página
```mermaid
flowchart LR
    I[index.html] --> P[portal.js]
    P -->|fetch| W[webs.json]
    W --> T[tarjetas]
    P -->|"?q="| B[resultados de búsqueda]
    E[estilo.css] --> T
    F[fondo.js] --> I
```

## 2. Cambiar una tarjeta
```mermaid
flowchart TD
    R[release de una app] --> G[gh release view: bytes y huella]
    G --> J[editar webs.json]
    J --> C[comprobar.py]
    C -->|falla| J
    C -->|bien| PU[commit y push a main]
    PU --> PG[GitHub Pages]
    PU --> CI[GitHub Actions: comprobar.py]
```

## 3. Guías y esquemas
```mermaid
flowchart LR
    S[guias/src/id.md] --> K[construir.py + Edge]
    K --> PDF[guias/id.pdf]
    K --> GI[guias/index.html]
    A[generar_flujogramas.py] --> SVG[flujogramas/app.svg]
    PDF --> BT[botón Guía]
    SVG --> BE[botón Esquema]
```

## 4. Instalable y sin red
```mermaid
flowchart LR
    U[usuario] --> IN[inicio/ o vuelos/ o finanzas/]
    IN --> SW[sw.js: red primero]
    SW -->|hay red| RED[GitHub Pages]
    SW -->|sin red| CA[caché]
    IN --> MA[manifest.webmanifest]
```
