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

## Verdecken und Symbolbilder
- Hausnummern, Klingelschilder, Briefkästen, Kfz-Kennzeichen und Personen verpixeln:
  `python3 tools/bild-optimieren.py <foto> <id> --verdecken x1,y1,x2,y2 [weitere Rechtecke]` (Pixelkoordinaten im Originalfoto).
  Ergebnis danach immer ansehen.
- Gibt es kein eigenes Foto (z. B. bei Wohnungen in Mehrparteienhäusern), ist ein **frei lizenziertes Stadtbild** erlaubt
  (Wikimedia Commons, CC0/CC BY/CC BY-SA). Pflicht: `bild_hinweis` „Symbolbild <Ort>, nicht das angekaufte Objekt“ und
  `bild_credit` „Foto: <Urheber>, <Lizenz>, via Wikimedia Commons|<Datei-URL>“. Das Skript verweigert Fremdbilder ohne Hinweis.

## Bildnachweise (Stand 2026-12-05)
| Datei | Herkunft | Lizenz |
|---|---|---|
| reutlingen-mehrfamilienhaus-* | eigenes Foto (geliefert von Scar), Hausnummer/Klingel verpixelt | Rechte bei da Silva Invest – **bestätigen** |
| eningen-mehrfamilienhaus-* | geliefert von Scar (Dateiname deutet auf ein Inseratsfoto hin), Hausnummer, Klingel, Briefkasten, Kennzeichen verpixelt | **Nutzungsrecht bestätigen** |
| nuertingen-eigentumswohnung-* | geliefert von Scar, Hausnummer verpixelt | Rechte bei da Silva Invest – **bestätigen** |
| stuttgart-west-symbolbild-* | [Zinnmann, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:20241105_Vogelsangstra%C3%9Fe,_Stuttgart_-_1614.jpg), zugeschnitten und verkleinert | CC BY-SA 4.0 (Bearbeitung ebenfalls CC BY-SA 4.0) |
| tuebingen-symbolbild-* | [Roman Eisele, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:T%C3%BCbingen_-_Altstadt_-_Neckarfront_-_Ansicht_von_Eberhardsbr%C3%BCcke_im_Herbst_(2016.Q1).jpg), zugeschnitten und verkleinert | CC BY-SA 4.0 (Bearbeitung ebenfalls CC BY-SA 4.0) |
