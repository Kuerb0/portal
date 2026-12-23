"""Comprobaciones del portal en un solo comando.

    python herramientas/comprobar.py            # todo: ficheros, Releases de GitHub y prueba de humo en Edge
    python herramientas/comprobar.py --rapido   # sin red ni navegador (solo ficheros)

Falla (código 1) si:
- estilo.css tiene llaves sin cerrar o una sección («/* ---- …») ha quedado dentro de otra regla (p. ej. un @media sin cerrar);
- webs.json no es válido, le falta un campo obligatorio, un id se repite, un resumen pasa de 130 caracteres,
  una ruta (imagen, guía, flujograma, icono, descarga local) no existe, a una captura le falta su copia .webp, o una descarga de una Release no existe o
  su tamaño o su huella no coinciden con «bytes» y «sha256» (lo mira con `gh release view`);
- una descarga no tiene «sha256», o la huella de una descarga local no es la del fichero;
- una página no tiene CSP, o la CSP no lleva la huella de un <script> escrito dentro de la página;
- una <img> de index.html o portal.js no tiene alt;
- hay un fichero de más de 200 KB en el repositorio al que no se refiere nadie;
- falla la prueba de humo (herramientas/humo.py).
"""
import base64
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
MAX_RESUMEN = 130
PESADO = 200 * 1024
OBLIGATORIOS = ["id", "titulo", "tipo", "seccion", "orden", "icono", "descripcion", "resumen", "estado"]
TIPOS = {"web", "app", "repo"}
RUTAS = ["imagen", "guia", "flujograma", "icono_img", "icono_app", "instalar", "abrir"]
RELEASE = re.compile(r"https://github\.com/([^/]+/[^/]+)/releases/download/([^/]+)/(.+)")

HUELLA = re.compile(r"[0-9a-f]{64}")
PAGINAS = ["index.html", "404.html", "guias/index.html", "inicio/index.html", "vuelos/index.html", "finanzas/index.html"]

errores = []


def css(texto):
    """Llaves equilibradas y cabeceras de sección siempre fuera de cualquier regla."""
    nivel, linea, i = 0, 1, 0
    while i < len(texto):
        if texto.startswith("/*", i):
            fin = texto.find("*/", i + 2)
            if fin < 0:
                return errores.append(f"estilo.css:{linea}: comentario sin cerrar")
            if texto.startswith("/* ----", i) and nivel:
                errores.append(f"estilo.css:{linea}: la sección «{texto[i + 8:fin].strip()[:40]}» ha quedado dentro de otra regla (¿falta una «}}» antes?)")
            linea += texto.count("\n", i, fin)
            i = fin + 2
            continue
        c = texto[i]
        if c in "\"'":
            fin = texto.find(c, i + 1)
            i = fin + 1 if fin > 0 else len(texto)
            continue
        if c == "\n":
            linea += 1
        elif c == "{":
            nivel += 1
        elif c == "}":
            nivel -= 1
            if nivel < 0:
                errores.append(f"estilo.css:{linea}: «}}» de más")
                nivel = 0
        i += 1
    if nivel:
        errores.append(f"estilo.css: quedan {nivel} llaves sin cerrar al final")


def releases(urls):
    vistos = {}
    for url, bytes_, sha in urls:
        repo, etiqueta, nombre = RELEASE.match(url).groups()
        if (repo, etiqueta) not in vistos:
            r = subprocess.run(["gh", "release", "view", etiqueta, "-R", repo, "--json", "assets"], capture_output=True, text=True)
            vistos[repo, etiqueta] = {a["name"]: a for a in json.loads(r.stdout)["assets"]} if r.returncode == 0 else None
        activos = vistos[repo, etiqueta]
        if activos is None:
            errores.append(f"no existe la Release {etiqueta} en {repo}")
        elif nombre not in activos:
            errores.append(f"la Release {etiqueta} de {repo} no tiene {nombre}")
        else:
            real = activos[nombre]
            if bytes_ and real["size"] != bytes_:
                errores.append(f"{nombre}: «bytes» dice {bytes_} y la Release tiene {real['size']}")
            if sha and real.get("digest") != f"sha256:{sha}":
                errores.append(f"{nombre}: «sha256» dice {sha} y la Release tiene {real.get('digest') or 'ninguna huella'}")


def webs():
    try:
        datos = json.loads((RAIZ / "webs.json").read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        return errores.append(f"webs.json no es JSON válido: {e}"), []
    urls, ids = [], set()
    for w in datos:
        nombre = w.get("id", "?")
        errores.extend(f"{nombre}: falta «{k}»" for k in OBLIGATORIOS if not w.get(k))
        if nombre in ids:
            errores.append(f"{nombre}: id repetido")
        ids.add(nombre)
        if w.get("tipo") not in TIPOS:
            errores.append(f"{nombre}: tipo «{w.get('tipo')}» (debe ser web, app o repo)")
        if len(w.get("resumen", "")) > MAX_RESUMEN:
            errores.append(f"{nombre}: el resumen tiene {len(w['resumen'])} caracteres (máximo {MAX_RESUMEN})")
        if not w.get("imagen") and not w.get("imagenes"):
            errores.append(f"{nombre}: sin «imagen» ni «imagenes»")
        if w.get("tipo") == "app" and not w.get("sin_descarga"):
            errores.extend(f"{nombre}: falta «{k}»" for k in ("version", "descargas") if not w.get(k))
        enlaces = [w.get(c) for c in ("url", "abrir", "version_web", "guia")] + [d["archivo"] for d in w.get("descargas", [])]
        errores.extend(f"{nombre}: «{e}» tiene que ser https:// o una ruta del portal" for e in enlaces
                       if e and not e.startswith("https://") and (":" in e or e.startswith(("//", "\\"))))
        fotos = w.get("imagenes", []) + w.get("imagenes_oscuro", [])
        if w.get("imagenes_oscuro") and len(w["imagenes_oscuro"]) != len(w.get("imagenes", [])):
            errores.append(f"{nombre}: «imagenes_oscuro» tiene que llevar las mismas capturas que «imagenes»")
        if w.get("pies") and len(w["pies"]) != len(w.get("imagenes") or [w.get("imagen")]):
            errores.append(f"{nombre}: «pies» tiene que llevar un comentario por captura")
        if "puntos" in w and not 3 <= len(w["puntos"]) <= 5:
            errores.append(f"{nombre}: «puntos» tiene que llevar de 3 a 5 frases")
        rutas = [w[k] for k in RUTAS if w.get(k)] + fotos
        for d in w.get("descargas", []):
            sha = d.get("sha256", "")
            if not HUELLA.fullmatch(sha):
                errores.append(f"{d['archivo']}: falta «sha256» (64 cifras hexadecimales en minúsculas)")
                sha = ""
            if RELEASE.match(d["archivo"]):
                urls.append((d["archivo"], d.get("bytes"), sha))
            else:
                rutas.append(d["archivo"])
                f = RAIZ / d["archivo"]
                if f.is_file() and d.get("bytes") and f.stat().st_size != d["bytes"]:
                    errores.append(f"{d['archivo']}: «bytes» dice {d['bytes']} y pesa {f.stat().st_size}")
                if f.is_file() and sha and hashlib.sha256(f.read_bytes()).hexdigest() != sha:
                    errores.append(f"{d['archivo']}: «sha256» no es la huella del fichero")
        errores.extend(f"{nombre}: no existe {r}" for r in rutas if not (RAIZ / r).exists())
        capturas = [w["imagen"]] if w.get("imagen") else []
        errores.extend(f"{nombre}: falta {c[:-4]}.webp (python herramientas/webp.py)" for c in capturas + fotos
                       if c.endswith(".jpg") and not (RAIZ / c).with_suffix(".webp").exists())
    return datos, urls


def imagenes_sin_alt():
    for nombre in ["index.html", "portal.js"]:
        texto = (RAIZ / nombre).read_text(encoding="utf-8")
        for m in re.finditer(r"<img\b[^>]*>", texto):
            if not re.search(r"\balt=", m.group(0)):
                errores.append(f"{nombre}:{texto.count(chr(10), 0, m.start()) + 1}: <img> sin alt")


def csp():
    """Cada página lleva su política y permite, por su huella, justo los scripts que tiene dentro."""
    for nombre in PAGINAS:
        texto = (RAIZ / nombre).read_text(encoding="utf-8")       # con saltos \n, que es como lo lee el navegador
        m = re.search(r'<meta http-equiv="Content-Security-Policy" content="([^"]+)"', texto)
        if not m:
            errores.append(f"{nombre}: no tiene CSP")
            continue
        for guion in re.findall(r"<script>(.*?)</script>", texto, re.S):
            huella = "sha256-" + base64.b64encode(hashlib.sha256(guion.encode()).digest()).decode()
            if huella not in m.group(1):
                errores.append(f"{nombre}: la CSP no permite uno de sus <script>; pon '{huella}' en script-src")


def pesados_sin_uso():
    ficheros = subprocess.run(["git", "ls-files", "-z"], cwd=RAIZ, capture_output=True, text=True, encoding="utf-8").stdout.split("\0")
    textos = [RAIZ / f for f in ficheros if f and Path(f).suffix in {".json", ".html", ".js", ".md", ".py", ".webmanifest", ".css"} and f != "README.md"]
    corpus = "\n".join(p.read_text(encoding="utf-8", errors="ignore") for p in textos)
    for f in ficheros:
        if f and (RAIZ / f).is_file() and (RAIZ / f).stat().st_size > PESADO and Path(f).name not in corpus:
            errores.append(f"{f}: {(RAIZ / f).stat().st_size // 1024} KB y nadie lo usa")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    rapido = "--rapido" in sys.argv
    css((RAIZ / "estilo.css").read_text(encoding="utf-8"))
    _, urls = webs()
    imagenes_sin_alt()
    csp()
    pesados_sin_uso()
    if not rapido:
        releases(urls)
    if errores:
        print("FALLA:\n  " + "\n  ".join(errores))
        sys.exit(1)
    print("Ficheros: bien" + ("" if rapido else ", Releases y huellas: bien"), flush=True)
    if not rapido:
        sys.exit(subprocess.run([sys.executable, str(RAIZ / "herramientas" / "humo.py")]).returncode)


if __name__ == "__main__":
    main()
