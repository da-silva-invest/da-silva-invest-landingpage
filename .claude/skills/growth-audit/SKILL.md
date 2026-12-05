---
name: growth-audit
description: Vollständiges technisches und Conversion-Audit der Website da-silva-invest.de (Live und lokal). Nutzen bei "Audit", "Website prüfen", "Conversion-Audit", "was können wir verbessern".
---
# /growth-audit

1. Deterministische Checks lokal: `node tools/seo-check.mjs` und `python3 tests/form_e2e.py`.
2. Live-Checks:
   - Statuscodes und Redirects: `curl -sI` für `https://da-silva-invest.de`, `https://www.da-silva-invest.de/`, `/sitemap.xml`, `/robots.txt`, eine nicht existierende URL (erwartet 404).
   - Lighthouse mobil und desktop (Befehl siehe `.claude/agents/seo-engineer.md`). Werte mit der Baseline in `docs/growth/strategy.md` vergleichen.
3. Funnel-Durchgang aus Besuchersicht (mobil zuerst): Hero → Vertrauen → Formular. Hürden notieren (Pflichtfelder, fehlende Kontaktalternativen, unklare Aussagen).
4. Delegiere die Bewertung bei größeren Änderungen an den Agenten `seo-engineer`.
5. Ergebnis: priorisierte Tabelle (Impact auf qualifizierte Leads, Aufwand, Risiko) und Aktualisierung der Baseline in `docs/growth/strategy.md`, falls sich Werte geändert haben.

Keine echten Formularanfragen senden. Nichts auf `main` ändern.
