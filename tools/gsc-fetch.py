#!/usr/bin/env python3
"""
Holt Search-Console-Daten kostenlos über die offizielle API und schreibt sie im selben ZIP-Format
wie der manuelle Export („Suchanfragen.csv“, „Seiten.csv“). Danach wertet tools/gsc-report.py sie aus.

Einmalige Einrichtung (kostenlos):
1. Google-Cloud-Projekt mit aktivierter „Google Search Console API“ und einem Dienstkonto.
2. JSON-Schlüssel des Dienstkontos lokal speichern, NIE ins Repo (z. B. ~/.config/gsc/dienstkonto.json).
3. In der Search Console unter Einstellungen → Nutzer und Berechtigungen die Dienstkonto-E-Mail
   mit Berechtigung „Eingeschränkt“ hinzufügen.
4. pip3 install --user google-auth requests

Aufruf:
  GSC_KEY_FILE=~/.config/gsc/dienstkonto.json python3 tools/gsc-fetch.py            # letzte 90 Tage
  GSC_KEY_FILE=... python3 tools/gsc-fetch.py --tage 28 --report                     # 28 Tage + Bericht

Ausgabe: docs/growth/data/gsc-JJJJ-MM-TT.zip
"""
import argparse
import csv
import datetime as dt
import io
import os
import pathlib
import subprocess
import sys
import zipfile

PROPERTY = "sc-domain:da-silva-invest.de"
SCOPE = "https://www.googleapis.com/auth/webmasters.readonly"
ROOT = pathlib.Path(__file__).resolve().parent.parent


def session(key_file):
    try:
        from google.oauth2 import service_account
        from google.auth.transport.requests import AuthorizedSession
    except ImportError:
        sys.exit("Fehlt: pip3 install --user google-auth requests")
    creds = service_account.Credentials.from_service_account_file(os.path.expanduser(key_file), scopes=[SCOPE])
    return AuthorizedSession(creds)


def query(s, start, end, dimension):
    url = f"https://www.googleapis.com/webmasters/v3/sites/{PROPERTY.replace(':', '%3A')}/searchAnalytics/query"
    rows, offset = [], 0
    while True:
        r = s.post(url, json={"startDate": start, "endDate": end, "dimensions": [dimension],
                              "rowLimit": 25000, "startRow": offset})
        if r.status_code != 200:
            sys.exit(f"API-Fehler {r.status_code}: {r.text[:300]}")
        batch = r.json().get("rows", [])
        rows += batch
        if len(batch) < 25000:
            return rows
        offset += 25000


def to_csv(rows, first_col):
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow([first_col, "Klicks", "Impressionen", "CTR", "Position"])
    for r in rows:
        w.writerow([r["keys"][0], int(r["clicks"]), int(r["impressions"]),
                    f"{100 * r['ctr']:.2f}%", f"{r['position']:.1f}"])
    return buf.getvalue()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tage", type=int, default=90)
    ap.add_argument("--report", action="store_true", help="danach tools/gsc-report.py ausführen")
    a = ap.parse_args()
    key = os.environ.get("GSC_KEY_FILE") or sys.exit("GSC_KEY_FILE ist nicht gesetzt (Pfad zum Dienstkonto-JSON).")

    end = dt.date.today() - dt.timedelta(days=3)  # GSC-Daten hängen 2–3 Tage nach
    start = end - dt.timedelta(days=a.tage - 1)
    s = session(key)
    queries = query(s, start.isoformat(), end.isoformat(), "query")
    pages = query(s, start.isoformat(), end.isoformat(), "page")

    out = ROOT / "docs/growth/data" / f"gsc-{end.isoformat()}.zip"
    out.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("Suchanfragen.csv", to_csv(queries, "Top-Suchanfragen"))
        z.writestr("Seiten.csv", to_csv(pages, "Top-Seiten"))
    print(f"<!-- {out.name} ({start} bis {end}): {len(queries)} Suchanfragen, {len(pages)} Seiten -->", file=sys.stderr)
    if a.report:
        # Vorperiode gleicher Länge für den Vergleich
        pend = start - dt.timedelta(days=1); pstart = pend - dt.timedelta(days=a.tage - 1)
        prev = ROOT / "docs/growth/data" / f"gsc-vorperiode-{pend.isoformat()}.zip"
        with zipfile.ZipFile(prev, "w", zipfile.ZIP_DEFLATED) as z:
            z.writestr("Suchanfragen.csv", to_csv(query(s, pstart.isoformat(), pend.isoformat(), "query"), "Top-Suchanfragen"))
            z.writestr("Seiten.csv", to_csv(query(s, pstart.isoformat(), pend.isoformat(), "page"), "Top-Seiten"))
        subprocess.run([sys.executable, str(ROOT / "tools/gsc-report.py"), str(out), str(prev)], check=False)


if __name__ == "__main__":
    main()
