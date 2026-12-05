# Livegang vorbereiten

Livegang heißt: `growth/fundament` wird in `main` übernommen, und Vercel deployt danach automatisch auf www.da-silva-invest.de.
**Dafür braucht es Scars ausdrückliche Freigabe im Thread.**

## Zwei Varianten

| | A: alles zusammen | B: Startseite zuerst (empfohlen) |
|---|---|---|
| Inhalt | Startseite, Referenzen, Kurzanfrage, beide Ratgeber, Technik | Startseite, Referenzen, Kurzanfrage, Technik. Die Ratgeber bleiben bis zur fachlichen Prüfung offline |
| Voraussetzung | Fachliche Prüfung der markierten Ratgeber-Aussagen (`review-2026-12-05.md`, Abschnitt 3) | Bestätigung der Bildrechte für die drei eigenen Fotos |
| Aufwand für Claude | Merge | Etwa 10 Minuten: Ratgeber-Ordner, Sitemap-Einträge und Links entfernen, dann Merge |

## Checkliste vor dem Merge
- [ ] Freigabe von Scar im Thread (Variante A oder B)
- [ ] Bildrechte der eigenen Referenzfotos bestätigt
- [ ] Bei Variante A: Ratgeber fachlich geprüft
- [ ] `node tools/seo-check.mjs` grün
- [ ] `node tools/referenzen.mjs --check` grün
- [ ] `python3 tests/form_e2e.py` grün (Formular, Kurzanfrage, Rechner)
- [ ] Vorschau im Browser angesehen, mobil und Desktop
- [ ] Impressum/Datenschutz: Die ungestagte Korrektur ist **nicht** Teil dieses Merges. Sie geht separat live, sobald die Rechtsfragen geklärt sind.

## Ablauf
1. `git switch main && git pull`
2. `git merge --no-ff growth/fundament` (bei B vorher den Ratgeber-Ausbau committen)
3. `git push origin main`. Vercel deployt in etwa einer Minute.
4. `bash tools/live-check.sh`. Alle Punkte müssen ✓ sein, bei Variante B entfallen die Ratgeber-Zeilen.
5. **Formular einmal echt testen.** Daniela schickt eine Anfrage mit dem Nachnamen „TEST bitte löschen“ und prüft, ob Mail und Excel-Zeile ankommen. Claude sendet keine echten Formulare.
6. In der Search Console unter „URL-Prüfung“ die neuen URLs zur Indexierung anmelden.

## Rollback (unter 2 Minuten)
- `git revert -m 1 <merge-commit> && git push origin main`. Vercel deployt den alten Stand.
- Alternativ im Vercel-Dashboard unter Deployments das vorherige Production-Deployment auswählen und „Promote to Production“ wählen. Das geht sofort und ohne Git.

## Nach dem Livegang
- Nach 1 Woche: Search Console → Seiten → Sind die neuen URLs indexiert?
- Nach 4 Wochen: erster Bericht mit `/growth-weekly`, Anfragen pro Quelle aus dem Lead-Excel.
