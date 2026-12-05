# Neue Referenz ergänzen (ca. 10 Minuten)

## Was Scar/Daniela liefern
1. **Ort** (Stadt oder Stadtteil, keine Straße)
2. **Objektart** (z. B. Mehrfamilienhaus, Eigentumswohnung, Zweifamilienhaus)
3. **2–3 Eckdaten** (z. B. „6 Wohneinheiten“, „vermietet“, „3 Zimmer“)
4. **Ein Satz**, was die Situation war. Nur Tatsachen zum Ankauf, keine Ergebnisse, Renditen oder Sanierungserfolge.
5. Optional **1 Foto** (Außenansicht, keine Personen, keine Hausnummern oder Kfz-Kennzeichen, keine Klingelschilder)
6. Bestätigung: „Darf veröffentlicht werden.“

Nicht liefern bzw. nie veröffentlichen: Adresse, Kaufpreis, Miete einzelner Mieter, Namen von Verkäufern oder Mietern, Ankaufsdatum auf den Tag.

## Was Claude damit macht
1. Foto aufbereiten: `python3 tools/bild-optimieren.py <foto> <id>`
   → 3:2-Zuschnitt, WebP + JPG, 600/1200 px, **alle EXIF- und GPS-Daten entfernt** (wird geprüft).
2. Eintrag in `data/referenzen.json` (Felder siehe vorhandene Einträge; `tags` steuern, auf welchen Ratgebern die Karte erscheint: `mfh`, `etw`, `vermietet`, `leerstand`, `erbe`, `sanierung`).
3. `node tools/referenzen.mjs` erzeugt die Karten auf Startseite und passenden Ratgebern.
4. `node tools/seo-check.mjs` und `python3 tests/form_e2e.py`, danach Vorschau und Freigabe.

## Eigene Projektseiten?
Entscheidung 2026-12-05: **noch nicht.** Die fünf Referenzen haben je 2–3 Eckdaten. Eigene Seiten wären inhaltsarm
(Thin Content) und würden kaum gesucht. Eine Projektseite lohnt sich erst, wenn es zu einem Ankauf eine echte Geschichte
mit mehreren Fotos, Ausgangslage, Ablauf und Zeitrahmen gibt, die Daniela freigibt.
