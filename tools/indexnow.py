#!/usr/bin/env python3
"""
Meldet alle URLs aus sitemap.xml per IndexNow an Bing (und weitere IndexNow-Suchmaschinen wie Yandex, Seznam).
Bing-Daten nutzt u. a. Microsoft Copilot. Kostenlos, kein Konto nötig: Die Berechtigung wird über die
Schlüsseldatei /09f1e055e5e5a8947a8772627ee1b3c1.txt im Website-Root nachgewiesen.

  python3 tools/indexnow.py            # senden
  python3 tools/indexnow.py --dry-run  # nur anzeigen
Läuft automatisch über .github/workflows/indexnow.yml, wenn sich sitemap.xml auf main ändert.
"""
import json, pathlib, re, sys, urllib.request

KEY = "09f1e055e5e5a8947a8772627ee1b3c1"
HOST = "www.da-silva-invest.de"
ROOT = pathlib.Path(__file__).resolve().parent.parent

urls = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", (ROOT / "sitemap.xml").read_text())
body = {"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls}
print(f"{len(urls)} URLs:", *urls, sep="\n  ")
if "--dry-run" in sys.argv:
    sys.exit(0)
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=json.dumps(body).encode(),
                             headers={"Content-Type": "application/json; charset=utf-8"}, method="POST")
try:
    with urllib.request.urlopen(req, timeout=30) as r:
        print("IndexNow-Antwort:", r.status)  # 200/202 = angenommen
except urllib.error.HTTPError as e:
    print("IndexNow-Fehler:", e.code, e.read()[:300])
    sys.exit(1)
