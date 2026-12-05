#!/usr/bin/env bash
# Prüft die Live-Website nach einem Deployment (nur lesende HTTP-Abfragen, sendet keine Formulare).
#   bash tools/live-check.sh                       # Produktion
#   bash tools/live-check.sh https://<vorschau-url> # andere Basis-URL (Vorschau nur mit Vercel-Login erreichbar)
set -u
BASE="${1:-https://www.da-silva-invest.de}"
fail=0
ok()   { echo "✓ $*"; }
bad()  { echo "✗ $*"; fail=1; }
code() { curl -s -o /dev/null --max-time 20 -w '%{http_code}' "$1"; }

for path in / /kontakt.html /impressum.html /datenschutz.html /sitemap.xml /robots.txt /css/style.css /js/main.js; do
  c=$(code "$BASE$path"); [ "$c" = 200 ] && ok "$c $path" || bad "$c $path (erwartet 200)"
done
c=$(code "$BASE/gibt-es-nicht"); [ "$c" = 404 ] && ok "404 für unbekannte Seiten" || bad "$c für unbekannte Seite (erwartet 404)"
# Ratgeber: nur wenn sie in der Sitemap stehen, müssen sie erreichbar sein; sonst müssen sie 404 liefern
if curl -s --max-time 20 "$BASE/sitemap.xml" | grep -q 'mehrfamilienhaus-verkaufen'; then
  for path in /geerbte-immobilie-verkaufen/ /mehrfamilienhaus-verkaufen/ /mehrfamilienhaus-verkaufen-boeblingen/ /vermietete-eigentumswohnung-verkaufen/ /immobilienankauf-stuttgart/ /sanierungsbeduerftige-immobilie-verkaufen/ /js/rechner.js; do
    c=$(code "$BASE$path"); [ "$c" = 200 ] && ok "$c $path" || bad "$c $path (erwartet 200)"
  done
  c=$(code "$BASE/geerbte-immobilie-verkaufen"); case "$c" in 200|301|308) ok "$c ohne Schrägstrich";; *) bad "$c ohne Schrägstrich";; esac
else
  for path in /geerbte-immobilie-verkaufen/ /mehrfamilienhaus-verkaufen/; do
    c=$(code "$BASE$path"); [ "$c" = 404 ] && ok "404 $path (noch nicht freigegeben)" || bad "$c $path (nicht freigegeben, erwartet 404)"
  done
fi
# Interne Unterlagen dürfen nicht öffentlich abrufbar sein (.vercelignore)
for path in /CLAUDE.md /docs/growth/strategy.md /data/referenzen.json /tools/seo-check.mjs /.claude/settings.json; do
  c=$(code "$BASE$path"); [ "$c" = 404 ] && ok "404 $path (nicht öffentlich)" || bad "$c $path ist öffentlich abrufbar"
done

home=$(curl -s --max-time 20 "$BASE/")
echo "$home" | grep -q 'id="salesForm"' && ok "Formular auf der Startseite" || bad "Formular fehlt"
echo "$home" | grep -q 'subject=Kurzanfrage' && ok "Kurzanfrage-Link vorhanden" || bad "Kurzanfrage-Link fehlt"
echo "$home" | grep -q 'id="referenzen"' && ok "Referenzsektion vorhanden" || bad "Referenzsektion fehlt"
echo "$home" | grep -qi 'name="robots" content="noindex' && bad "Startseite hat noindex!" || ok "Startseite indexierbar"
curl -s --max-time 20 "$BASE/js/main.js" | grep -q 'hook.eu1.make.com' && ok "Webhook-URL in main.js" || bad "Webhook-URL fehlt in main.js"
curl -s --max-time 20 "$BASE/sitemap.xml" | grep -q '<loc>https://www.da-silva-invest.de/</loc>' && ok "Startseite in der Sitemap" || bad "Startseite fehlt in der Sitemap"

headers=$(curl -sI --max-time 20 "$BASE/")
for h in x-content-type-options referrer-policy x-frame-options permissions-policy; do
  echo "$headers" | grep -qi "^$h:" && ok "Header $h" || bad "Header $h fehlt"
done
echo "$headers" | grep -qi '^x-robots-tag: noindex' && bad "X-Robots-Tag noindex auf Produktion!" || ok "kein X-Robots-Tag noindex"
c=$(code "$BASE/images/referenzen/reutlingen-mehrfamilienhaus-600.webp"); [ "$c" = 200 ] && ok "Referenzbilder erreichbar" || bad "$c Referenzbild (erwartet 200)"

[ $fail = 0 ] && echo "Alles in Ordnung." || echo "Mindestens eine Prüfung fehlgeschlagen."
exit $fail
