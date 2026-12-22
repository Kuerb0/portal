"""Hace img/og.jpg (1200x630), la imagen que sale al compartir el portal en redes y mensajería.

    python herramientas/og.py

Monta una página con la foto de perfil, el nombre, el lema y cuatro capturas, y la fotografía con Edge sin ventana (como guias/construir.py).
Volver a hacerla si cambian el nombre, el lema o las capturas.
"""
import base64
import sys
import tempfile
import time
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "guias"))
from construir import Edge  # noqa: E402

CAPTURAS = ["img/galeria/visualizador-1.jpg", "img/galeria/viajes-buscador-claro.jpg", "img/clawd.jpg", "img/consumo.jpg"]


def main():
    url = lambda r: (RAIZ / r).as_uri()
    html = f"""<!doctype html><meta charset="utf-8"><style>
  body{{margin:0;width:1200px;height:630px;overflow:hidden;font-family:"Segoe UI",system-ui,sans-serif;color:#33241c;
       background:radial-gradient(60% 70% at 15% 20%,rgba(255,150,90,.25),transparent 70%),#fdf6ee;display:flex;align-items:center;gap:48px;padding:0 56px;box-sizing:border-box}}
  .texto{{flex:0 0 470px}}
  img.cuervo{{width:120px;height:120px;border-radius:50%;border:4px solid #fff}}
  h1{{margin:22px 0 10px;font-size:64px;letter-spacing:-1px;line-height:1}}
  p{{margin:0;font-size:28px;line-height:1.35;color:#6a5448}}
  .capturas{{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:16px}}
  .capturas img{{width:100%;aspect-ratio:16/9;object-fit:cover;object-position:top left;border-radius:12px;border:1px solid #ead9c8;box-shadow:0 10px 30px rgba(90,50,20,.22)}}
</style>
<div class="texto"><img class="cuervo" src="{url('img/perfil.jpg')}" alt=""><h1>Mario Espinosa</h1>
<p>Sin datos, solo eres otra persona más dando su opinión.</p></div>
<div class="capturas">{"".join(f'<img src="{url(c)}" alt="">' for c in CAPTURAS)}</div>"""
    tmp = Path(tempfile.mkdtemp()) / "og.html"
    tmp.write_text(html, encoding="utf-8")
    edge = Edge()
    try:
        edge.cmd("Page.enable")
        edge.cmd("Emulation.setDeviceMetricsOverride", width=1200, height=630, deviceScaleFactor=1, mobile=False)
        edge.cmd("Page.navigate", url=tmp.as_uri())
        time.sleep(1.5)
        datos = edge.cmd("Page.captureScreenshot", format="jpeg", quality=88)["data"]
        (RAIZ / "img" / "og.jpg").write_bytes(base64.b64decode(datos))
    finally:
        edge.cerrar()
    print("img/og.jpg:", (RAIZ / "img" / "og.jpg").stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
