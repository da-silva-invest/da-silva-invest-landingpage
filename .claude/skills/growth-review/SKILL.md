---
name: growth-review
description: Unabhängige Prüfung aller vorgeschlagenen Änderungen vor einer Freigabe (Red Team). Nutzen bei "prüfen", "review", "ist das freigabefähig", vor jedem Merge nach main.
---
# /growth-review

1. Agent `growth-reviewer` mit dem aktuellen Branch beauftragen. Ihm **nicht** die eigene Einschätzung mitgeben, nur den Branch-Namen und das Ziel der Änderung.
2. Kritische und wichtige Befunde beheben, dann erneut prüfen (max. 3 Runden).
3. Freigabepaket für Scar erstellen:
   - Was ändert sich für Besucher (in einfachen Worten)?
   - Welche neuen Aussagen über das Unternehmen werden veröffentlicht?
   - Rechtlich relevante Änderungen?
   - Testergebnisse (`seo-check`, `form_e2e`, Lighthouse).
   - Rollback: `git revert <merge-commit>` und Push auf `main` (Vercel deployt automatisch).
4. Ohne ausdrückliche Freigabe von Scar kein Push und kein Merge.
