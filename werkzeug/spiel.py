#!/usr/bin/env python3
"""Neue Fassung des Spiels freigeben: nach jeder Aenderung in spiel/ einmal ausfuehren, dann committen und pushen.

Zaehlt die Nummer in spiel/index.html hoch und schreibt spiel/version.json mit den Pruefsummen.
Die iPhone-App laedt eine Fassung nur, wenn die Nummer hoeher ist und jede Pruefsumme stimmt.
"""
import hashlib, json, re, sys
from pathlib import Path

ordner = Path(__file__).resolve().parent.parent / 'spiel'
seite, stand = ordner / 'index.html', ordner / 'version.json'
erlaubt = re.compile(r'^[a-z0-9][a-z0-9.-]*$')

dateien = sorted(p for p in ordner.iterdir() if p.is_file() and p.name != 'version.json' and p.suffix != '.md')
for p in dateien:
    if not erlaubt.match(p.name):
        sys.exit(f'Dateiname nur aus a-z, 0-9, Punkt und Bindestrich: {p.name}')

summen = lambda: {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in dateien}
alt = json.loads(stand.read_text()) if stand.exists() else {'nummer': 0, 'dateien': {}}
if alt['dateien'] == summen():
    sys.exit(f"Nichts geaendert, es bleibt bei Fassung {alt['nummer']}.")

nummer = alt['nummer'] + 1
text, n = re.subn(r'const FASSUNG=\d+;', f'const FASSUNG={nummer};', seite.read_text())
if n != 1:
    sys.exit('In spiel/index.html fehlt "const FASSUNG=...;"')
seite.write_text(text)
stand.write_text(json.dumps({'nummer': nummer, 'dateien': summen()}, indent=1) + '\n')
print(f'Fassung {nummer} mit {len(dateien)} Dateien ist bereit.')
