---
name: growth-weekly
description: Wöchentliche Wachstumsanalyse und Management-Report (Search Console, Vercel Analytics, Leads, Chancen). Nutzen bei "Wochenbericht", "growth report", "SEO-Chancen", "was hat sich getan".
---
# /growth-weekly

Ziel: in maximal 15 Minuten und wenigen Tokens die 3 wichtigsten Chancen der Woche finden.

1. Daten einsammeln (nur was vorliegt, sonst als „fehlt“ markieren):
   - Search Console: wenn `GSC_KEY_FILE` gesetzt ist, `python3 tools/gsc-fetch.py --tage 28 --report`; sonst Export (CSV im Ordner `docs/growth/data/`, falls vom Team abgelegt): Impressionen, Klicks, CTR, Position je Seite und Suchanfrage.
   - Vercel Analytics: Besucher und Einstiegsseiten (vom Team als Zahlen geliefert).
   - Anzahl Anfragen und qualifizierte Angebote der Woche (vom Team geliefert; die Lead-Excel liegt in OneDrive, nicht im Repo).
2. Auswerten:
   - Suchanfragen mit Impressionen, aber Position 8–20 → Seite inhaltlich vertiefen.
   - Seiten mit Impressionen, aber CTR unter dem Durchschnitt → Title/Description-Test vorschlagen (nur wenn letzte Änderung ≥ 4 Wochen her).
   - Neue Suchanfragen mit Verkaufsabsicht → Kandidat für `docs/growth/content-registry.csv`.
3. `node tools/seo-check.mjs` ausführen.
4. Bericht oben in `docs/growth/weekly-report.md` einfügen (neueste Woche zuerst, max. 15 Zeilen):
   North-Star-Wert · Funnel-Zahlen · 3 Chancen mit Begründung · offene Freigaben.

Keine Inhalte ohne Daten ändern. Keine Zahlen schätzen.
