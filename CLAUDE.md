# da Silva Invest – Projektregeln

## Projektziel
Dieses Repository enthält ausschließlich den Quellcode der Landingpage von da Silva Invest.

## Projektstruktur

Dieses Repository enthält:
- HTML
- CSS
- JavaScript
- Impressum
- Datenschutz

Es enthält NICHT:
- Excel-Dateien
- OneDrive-Dokumente
- Make.com-Konfigurationen
- Objektunterlagen

Diese liegen ausschließlich in OneDrive.

## Arbeitsweise

- Änderungen immer zuerst erklären.
- Anschließend lokal umsetzen.
- Danach die wichtigsten Änderungen (Diff) zeigen.
- Niemals ohne ausdrückliche Freigabe auf GitHub pushen.
- Niemals direkt auf main arbeiten, wenn größere Änderungen erfolgen.

## Entwicklungsprinzipien

- Keep it simple.
- Keine unnötigen Frameworks.
- Lesbarer und sauber dokumentierter Code.
- Mobile First.
- Hohe Performance.
- Gute Conversion.
- DSGVO-konform.

## Automatisierungen

Die Landingpage kommuniziert ausschließlich mit Make.com über einen Webhook.

Keine Änderungen an Make.com oder OneDrive vornehmen oder voraussetzen.

## Bei Unsicherheiten

Immer zuerst nachfragen.
Keine Annahmen treffen.

## Growth-System (seit 2026-12-05)

- Strategie, Baseline, 30/60/90-Plan, Loops: `docs/growth/strategy.md` (zuerst lesen).
- Entscheidungen: `docs/growth/decisions.md` · Quellen: `docs/growth/sources.md` · Experimente: `docs/growth/experiments.md`
- Register: `docs/growth/content-registry.csv`, `keywords.csv` (Keyword-Datenbank), `keyword-map.csv` (Cluster), `opportunities.csv`, Wettbewerber + Gap-Analyse: `competitors.md`
- Wochenbericht: `.github/workflows/gsc-weekly.yml` → `tools/gsc-fetch.py` → `tools/gsc-report.py` (+ `tools/competitor-watch.py`); Lead-Zahlen monatlich in `docs/growth/leads.csv`
- Agenten: `.claude/agents/` (seo-engineer, market-research, content-writer, growth-reviewer)
- Skills: `/growth-audit`, `/growth-weekly`, `/content-create`, `/competitor-scan`, `/growth-review`
- Tests vor jeder Freigabe: `node tools/seo-check.mjs` und `python3 tests/form_e2e.py`
  (der Formular-Test fängt den Make-Webhook ab und sendet nie eine echte Anfrage).
- Ratgeberseiten liegen als `/<slug>/index.html` und verwenden absolute Pfade (`/css/style.css`).
- Unternehmensangaben nur aus dem Abschnitt „Verbindliches Ankaufsprofil“ in `docs/growth/strategy.md`. Nichts erfinden.
- Referenzprojekte nur aus `data/referenzen.json`; nach Änderungen `node tools/referenzen.mjs` (Ablauf: `docs/growth/referenzen-workflow.md`).
