# Automatisierung: was tatsächlich läuft und was nur dokumentiert ist (Stand 05.12.2026)

| Aufgabe | Wie | Status | Läuft ohne Rechner? |
|---|---|---|---|
| Täglicher technischer Website-Check | GitHub Action `uptime.yml` → `tools/live-check.sh` (28+ Prüfungen) | **läuft** (aktiviert 05.12.2026) | ja |
| Tests bei jeder Änderung (SEO-Check, Referenzen, Formular, Rechner) | GitHub Action `qa.yml` (main, review-Branches, Pull Requests) | **läuft** | ja |
| Wöchentliche Ranking- und Keyword-Analyse | GitHub Action `gsc-weekly.yml` → `gsc-fetch.py` + `gsc-report.py` (Vorperiode, Top 3/Top 10, Position 4–20, CTR, Zielseiten) | **läuft**, montags 07:23 MEZ, Ergebnis als GitHub-Issue | ja |
| Wöchentliche Wettbewerbsanalyse (neue Seiten in Sitemaps) | `tools/competitor-watch.py`, Teil des Wochenberichts | **läuft** | ja |
| Automatische Priorisierung der nächsten SEO-Maßnahmen | Regelbasiert in `gsc-report.py` („Die drei wichtigsten nächsten Maßnahmen“) | **läuft**, braucht GSC-Daten | ja |
| Meldung neuer Seiten an Bing/Copilot (IndexNow) | GitHub Action `indexnow.yml` bei Änderung der Sitemap | **läuft** (erste Meldung 05.12.: 202) | ja |
| SEO-Check nach jeder Datei-Änderung durch Claude | Hook in `.claude/settings.json` | läuft in Claude-Sessions | nein |
| Monatliche Lead-Analyse | `docs/growth/leads.csv` → Wochenbericht Abschnitt 1 | **nur dokumentiert**: Die Zahlen muss Daniela monatlich eintragen. Make speichert Ausführungen nur 7 Tage, die Lead-Excel in OneDrive ist für Claude nicht erreichbar | – |
| Wöchentliche Suche nach neuen Reichweitenmöglichkeiten | `/competitor-scan` (Claude-Skill) | **nur dokumentiert**: braucht eine Claude-Session; ohne KI nicht sinnvoll automatisierbar | nein |
| Wettbewerber-Snapshot aktualisieren | `python3 tools/competitor-watch.py --update` + Commit | manuell (monatlich) | – |

Alle laufenden Automatisierungen sind kostenlos: GitHub-Actions-Freikontingent und Search Console API, ohne KI-API-Kosten.
