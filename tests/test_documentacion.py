"""Estructura de la documentación: CLAUDE.md con índice de docs/, README con flujograma en cada carpeta
importante, flujograma general, nada privado en los .md. Se lanza con: python tests/test_documentacion.py"""
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
errores = []


def comprobar(cond, msg):
    if not cond:
        errores.append(msg)


def leer(r):
    return (RAIZ / r).read_text(encoding='utf-8')


claude = leer('CLAUDE.md')
n = len(claude.encode('utf-8'))
comprobar(3000 <= n <= 6000, f'CLAUDE.md debe pesar 3000-6000 B (pesa {n})')
comprobar(re.search(r'README[\s\S]{0,40}para humanos', claude, re.I), 'CLAUDE.md debe decir que los README y flujogramas son para humanos')
comprobar(not re.search(r'^\s*@\S+', claude, re.M), 'CLAUDE.md no debe usar @imports')
docs = [f.name for f in (RAIZ / 'docs').glob('*.md') if f.name != 'README.md']
comprobar(len(docs) >= 4, 'faltan documentos en docs/')
for d in docs:
    comprobar('docs/' + d in claude, f'docs/{d} no aparece en el índice de CLAUDE.md')
for m in re.finditer(r'`docs/([\w.-]+\.md)`', claude):
    comprobar((RAIZ / 'docs' / m.group(1)).exists(), f'CLAUDE.md cita docs/{m.group(1)}, que no existe')

for c in ['.', 'docs', 'herramientas', 'tests', 'flujogramas', 'guias']:
    r = RAIZ / c / 'README.md'
    if not r.exists():
        errores.append(f'falta {c}/README.md')
        continue
    m = re.search(r'```mermaid\r?\n([\s\S]*?)```', r.read_text(encoding='utf-8'))
    if not m:
        errores.append(f'{c}/README.md no tiene flujograma Mermaid')
        continue
    f = m.group(1)
    comprobar(re.search(r'^\s*(flowchart|graph)\s+(TD|TB|LR|RL|BT)', f, re.M), f'{c}/README.md: el flujograma debe empezar por «flowchart TD|LR…»')
    comprobar('-->' in f, f'{c}/README.md: el flujograma no tiene flechas')
    comprobar(f.count('[') == f.count(']'), f'{c}/README.md: corchetes sin cerrar')

flujos = re.findall(r'```mermaid\r?\n([\s\S]*?)```', leer('docs/flujograma.md'))
comprobar(len(flujos) >= 4, f'docs/flujograma.md debe tener al menos 4 flujogramas (tiene {len(flujos)})')
for i, f in enumerate(flujos, 1):
    comprobar(re.search(r'^\s*(flowchart|graph|sequenceDiagram)', f, re.M), f'flujograma {i}: tipo Mermaid no válido')
    comprobar(f.count('[') == f.count(']'), f'flujograma {i}: corchetes sin cerrar')

for s in ('webs.json', 'index.html', 'portal.js', 'estilo.css', 'sw.js', 'herramientas/comprobar.py', 'herramientas/humo.py',
          'herramientas/generar_flujogramas.py', 'herramientas/og.py', 'herramientas/webp.py', 'guias/construir.py'):
    comprobar((RAIZ / s).exists(), f'falta {s}')

ficheros = subprocess.run(['git', 'ls-files', '*.md'], cwd=RAIZ, capture_output=True, text=True).stdout.split()
ficheros += [str(p.relative_to(RAIZ)) for p in RAIZ.rglob('*.md') if 'guias' not in p.parts or p.name == 'README.md']
for f in sorted(set(ficheros)):
    if not (RAIZ / f).exists():
        continue
    t = leer(f)
    comprobar(not re.search(r'github_pat_[A-Za-z0-9_]{20,}|ghp_[A-Za-z0-9]{20,}', t), f'{f}: parece contener un token')
    comprobar(not re.search(r'[\w.+-]+@(?!ejemplo\.|example\.)[\w-]+\.(com|es|org|net)\b', t, re.I), f'{f}: parece contener un correo real')
    comprobar('1drv.ms' not in t and 'sharepoint.com' not in t, f'{f}: parece contener un enlace de OneDrive')

if errores:
    print('FALLOS:')
    for e in errores:
        print(' -', e)
    sys.exit(1)
print('TEST OK')
