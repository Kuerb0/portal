"""Hace img/galeria/<app>-portada.jpg (1600x900), la primera imagen de cada tarjeta: icono, nombre, frase y una pantalla de la app.

    python herramientas/portadas.py

Todas salen de la misma plantilla, cada una con su color, y se fotografían con Edge sin ventana (como herramientas/og.py).
Después hay que ejecutar herramientas/webp.py. Volver a hacerlas si cambian el nombre, la frase o la captura.
"""
import base64
import sys
import tempfile
import time
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "guias"))
from construir import Edge  # noqa: E402

# fichero, icono, nombre, frase, captura y color de fondo (el de la tarjeta, oscurecido para que la letra blanca se lea)
PORTADAS = [
    ("visualizador", "visualizador", "Visualizador de datos", "ETL, visualización y modelación automática", "visualizador-paso-2", "#8f1018"),
    ("viajes", "viajes", "Viajes", "Presupuesta todo tu viaje, todo en un mismo sitio", "viajes-hoteles-claro", "#1c4f9f"),
    ("clawd", "clawd", "Clawd", "Todos los chats de Claude, a la vista", "clawd-tres", "#94401f"),
    ("consumo", "consumo", "Consumo", "Saber si llegas al final de la semana", "consumo-ritmo", "#12604a"),
]


def pagina(icono, nombre, frase, captura, color):
    url = lambda r: (RAIZ / r).as_uri()
    return f"""<!doctype html><meta charset="utf-8"><style>
  body{{margin:0;width:1600px;height:900px;overflow:hidden;position:relative;font-family:"Segoe UI",system-ui,sans-serif;color:#fff;
       background:radial-gradient(70% 90% at 0 0,rgba(255,190,140,.30),transparent 70%),{color}}}
  .texto{{position:absolute;left:72px;top:0;bottom:0;width:570px;display:flex;flex-direction:column;justify-content:center}}
  .texto img{{width:150px;height:150px;object-fit:contain}}
  .texto img[src$="consumo.png"]{{box-sizing:border-box;padding:16px;border-radius:32px;background:#fff}}
  h1{{margin:40px 0 22px;font-size:100px;letter-spacing:-3px;line-height:1}}
  p{{margin:0;font-size:52px;line-height:1.25;color:#fff;text-wrap:balance}}
  .trozo{{position:absolute;left:670px;top:203px;width:878px;height:494px;border-radius:24px;border:3px solid rgba(255,255,255,.35);box-shadow:0 30px 80px rgba(0,0,0,.45)}}
</style>
<div class="texto"><img src="{url(f'img/iconos/{icono}.png')}" alt=""><h1>{nombre}</h1><p>{frase}</p></div>
<img class="trozo" src="{url(f'img/galeria/{captura}.jpg')}" alt="">"""


def main():
    tmp = Path(tempfile.mkdtemp()) / "portada.html"
    edge = Edge()
    try:
        edge.cmd("Page.enable")
        edge.cmd("Emulation.setDeviceMetricsOverride", width=1600, height=900, deviceScaleFactor=1, mobile=False)
        for fichero, *datos in PORTADAS:
            tmp.write_text(pagina(*datos), encoding="utf-8")
            edge.cmd("Page.navigate", url=tmp.as_uri())
            time.sleep(1.5)
            jpg = RAIZ / "img" / "galeria" / f"{fichero}-portada.jpg"
            jpg.write_bytes(base64.b64decode(edge.cmd("Page.captureScreenshot", format="jpeg", quality=86)["data"]))
            print(jpg.name, jpg.stat().st_size // 1024, "KB")
    finally:
        edge.cerrar()


if __name__ == "__main__":
    main()
