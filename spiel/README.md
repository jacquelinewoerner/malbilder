# My happy Place

Das Spiel, das die iPhone-App zeigt. Die App schaut beim Öffnen hier auf `main` nach und lädt eine neue Fassung selbst.

## Etwas ändern
1. Dateien in diesem Ordner bearbeiten (fast alles steckt in `index.html`).
2. `python3 werkzeug/spiel.py` ausführen. Das zählt die Fassung hoch und schreibt `version.json`.
3. Beides zusammen committen und auf `main` pushen.

Ohne Schritt 2 lädt die App nichts. Vorher im Browser testen: Startseite, ein Felderbild, ein Pixelbild.

## Nicht ändern
- Kennungen von Bildern, den Namen der Datenbank `malen-nach-zahlen` und die Schlüssel `mzn-…`: daran hängen die gemalten Bilder.
- Die Meldung `nativ('fassung')?.postMessage('bereit')`: bleibt sie aus, nimmt die App die alte Fassung zurück.

Icon, App-Name, Vibration und Bewegungssensor stecken in der App selbst und brauchen Xcode.
Schriften: Nunito und Dancing Script (SIL Open Font License). Der Marmor ist selbst berechnet.
