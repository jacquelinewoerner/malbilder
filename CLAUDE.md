# Neue Motive zeichnen

Ziel: hübsche, klar erkennbare flache Illustrationen, die als Malen nach Zahlen (Felder und Pixel) gut funktionieren.

## Ablauf
1. Letzte Dateien in `motive/` ansehen: Stil übernehmen, vorhandene Motive nicht wiederholen.
2. Neue Datei (heutiges Datum, Berlin) mit `export default [ ... ]` anlegen: morgens `motive/JJJJ-MM-TT.js`, abends (ab 15 Uhr) `motive/JJJJ-MM-TT-abend.js`. Gibt es sie schon, nichts tun.
3. `node werkzeug/bauen.mjs` prüft alles und schreibt `bilder.json`. Fehler beheben.
4. `python3 werkzeug/vorschau.py JJJJ-MM-TT /tmp/v.png` (abends `JJJJ-MM-TT-abend`) und das Bild ansehen. Unschönes einmal nachbessern, misslungene Motive ersetzen, dann erneut bauen.
5. Nur die neue Motivdatei und `bilder.json` committen und auf `main` pushen (die App liest `main`).

## Mischung: 10 Motive je Durchgang, morgens und abends
- 4 einfache (`lv:1`, etwa 25 bis 60 Felder, ein großes Hauptmotiv)
- 4 mittlere (`lv:2`, etwa 100 bis 250 Felder)
- 2 detaillierte (`lv:3`, etwa 250 bis 500 Felder, ganze Szenen mit wiederholten Elementen in Schleifen)
- Etwa 6 bis 7 aus Mode (`cat:'mode'`) und Essen (`cat:'essen'`), der Rest abwechselnd: Tiere (`tiere`), Natur, Reisen, Wohnen, Jahreszeiten (`orte`), Mandalas (`muster`).

## Zeichenregeln
- Fläche 900 x 1200 (Mandala oder Aufsicht: `w` und `h` je 900 bis 1000). Hintergrund immer vollflächig.
- `pal`: 10 bis 23 deutlich verschiedene Farben als `#rrggbb`, alle benutzen, keine Farbe doppelt.
- Stift `a`: `p(farbe,pfad)` Fläche, `l(farbe,pfad,breite)` Linie, `c(farbe,x,y,r)` Kreis, `e(farbe,x,y,rx,ry,grad)` Ellipse, `at(x,y,grad,skala oder [sx,sy],()=>{})` verschieben, `clip(pfad,()=>{})` Muster in Form.
- Helfer in `werkzeug/formen.mjs`: `S` Stern, `R` Rechteck, `ring`, `blume`, `blatt`, `HERZ`.
- Tiefe durch 2 bis 3 Tonwerte je Farbe (Grund, Schattenfläche, Glanz). Keine Verläufe, keine Schrift, keine Zahlen.
- Kleinste Formen mindestens etwa 10 breit, Linien mindestens 8 (feine Fäden ausnahmsweise 4).
- Nur eigene Motive: keine Marken, Logos, bekannten Figuren, echten Personen oder nachgezeichneten Kunstwerke.
- `id`: klein, a-z, 0-9 und Bindestrich, niemals eine vorhandene Kennung wiederverwenden (auch nicht: bergsee fuchs ballons riff blumen mandala eis katze wal rakete kaefer dino hafen eule pfau falter winter sternmandala tasche pumps kleid strand boutique garderobe cupcake burger pizza sushi etagere obst). `name`: deutsch, höchstens 40 Zeichen.
- Alte Motivdateien nie ändern: angefangene Bilder in der App hängen daran.
