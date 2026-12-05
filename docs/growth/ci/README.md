# GitHub-Actions-Vorlagen

Diese beiden Workflows sind fertig, liegen aber hier statt in `.github/workflows/`, weil der Git-Zugang
auf diesem Rechner keine Berechtigung zum Anlegen von Workflows hat (GitHub-Scope `workflow` fehlt).

Aktivieren (einmalig, ca. 2 Minuten):
1. Auf github.com im Repository „Add file → Create new file“ wählen.
2. Als Dateinamen `.github/workflows/qa.yml` eingeben und den Inhalt von `qa.yml` einfügen. Committen.
3. Dasselbe für `.github/workflows/uptime.yml`.

- `qa.yml`: SEO-Check und Formular-Test bei jedem Pull Request und Push auf main.
- `uptime.yml`: tägliche Prüfung, ob Startseite, Formular, Sitemap und robots.txt live erreichbar sind.
Beide sind im kostenlosen GitHub-Kontingent enthalten.
