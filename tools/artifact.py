#!/usr/bin/env python3
"""Erzeugt aus index.html die Fassung für das claude.ai-Artefakt.

Aufruf: python3 tools/artifact.py ZIELORDNER
Unterschiede zur App: Schrift und Three.js kommen vom CDN, alles für die Installation fällt weg.
"""
import re, shutil, sys
from pathlib import Path

root, out = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
h = (root / 'index.html').read_text(encoding='utf8')
h = h.replace(',viewport-fit=cover', '')
h = re.sub(r'<meta name="(description|theme-color|apple-[^"]*)"[^>]*>\n', '', h)
h = re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>\n', '', h)
h = h.replace('<link rel="stylesheet" href="app/app.css">\n', '')
h = h.replace('<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@600;700&display=swap">\n<link rel="stylesheet" href="style.css">')
h = h.replace('app/three.min.js', 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js')
h = h.replace('<script src="app/app.js"></script>\n', '')
assert 'app/' not in h, 'Es ist noch ein Verweis auf app/ übrig'
(out / 'index.html').write_text(h, encoding='utf8')
for f in re.findall(r'(?:src|href)="([\w-]+\.(?:js|css))"', h):
    shutil.copy(root / f, out / f)
print('\n'.join(sorted(p.name for p in out.iterdir())))
