# GitHub Actions (seit 05.12.2026 aktiv)

Alle Workflows liegen in `.github/workflows/` und laufen im kostenlosen GitHub-Kontingent:
- `uptime.yml`: täglicher Live-Check (`tools/live-check.sh`)
- `qa.yml`: SEO-Check, Referenzen-Check, Formular- und Rechner-Test bei jedem Pull Request und Push auf main
- `gsc-weekly.yml`: Wochenbericht als GitHub-Issue (montags)
