# Conversion- und SEO-Experimente

Format je Experiment: Hypothese · Messgröße · Mindestlaufzeit · Status · Ergebnis

## E1 – Telefonnummer und Porträtfoto
- **Hypothese:** Eine sichtbare Telefonnummer und ein echtes Foto der Ansprechpartnerin erhöhen die Anfragequote, weil Eigentümer vor einer großen Entscheidung eine Person sehen und erreichen wollen.
- **Messgröße:** Anfragen pro 100 Besucher (Vercel Analytics + Lead-Excel), Anrufe (manuell zählen).
- **Mindestlaufzeit:** 8 Wochen vorher/nachher (zu wenig Traffic für A/B-Test).
- **Status:** wartet auf Telefonnummer und Foto.

## E2 – Kurzanfrage / Rückrufwunsch
- **Hypothese:** Ein Teil der Besucher bricht das 6-Schritte-Formular ab. Eine Kurzanfrage (Name, Telefon, PLZ, Objektart) fängt diese Kontakte auf, ohne die qualifizierte Anfrage zu ersetzen.
- **Risiko:** mehr, aber weniger qualifizierte Kontakte; neue Feldstruktur im Make-Webhook.
- **Voraussetzung:** Freigabe; Klärung, wie Make eine zusätzliche Feldkombination verarbeitet (z. B. Feld `formular = kurz`).
- **Status:** Idee, nicht umgesetzt.

## E3 – Ratgeber als Einstieg
- **Hypothese:** Situationsbezogene Ratgeber erzeugen Impressionen für Suchanfragen, die die Startseite nicht abdeckt.
- **Messgröße:** GSC-Impressionen und Klicks je Ratgeber-URL, Anfragen mit Einstieg über Ratgeber (Vercel Analytics: Pfad).
- **Mindestlaufzeit:** 12 Wochen nach Indexierung.
- **Status:** Seiten im Entwurf auf Branch `growth/fundament`.

## E4 – Regionale Schwerpunktseite Böblingen (Backlog-Start 05.12.2026)
- **Hypothese:** Eine Böblingen-Seite mit amtlichen Quellen, Rechner und Referenzen rankt für „mehrfamilienhaus verkaufen böblingen/sindelfingen“, weil dort bisher nur ein Wettbewerber (ab 6 WE) eine Seite hat.
- **Messgröße:** GSC-Impressionen/Position für Suchanfragen mit „böblingen“/„sindelfingen“; Anfragen mit PLZ 710xx.
- **Mindestlaufzeit:** 12 Wochen nach Indexierung. **Status:** Review-Branch.

## E5 – Telefon/WhatsApp
- **Hypothese:** Alle sichtbaren Wettbewerber bieten Telefon/WhatsApp; ohne verlieren wir Eigentümer, die nicht schreiben wollen. **Status:** wartet auf Nummer.

## E6 – Tippgeber-/Maklerprogramm
- **Hypothese:** Ein Programm mit erfolgsabhängiger Prämie erzeugt Off-Market-Leads unabhängig von Google. **Status:** Entscheidung Scar.
