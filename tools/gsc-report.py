#!/usr/bin/env python3
"""
Kostenlose, deterministische Auswertung eines Google-Search-Console-Exports (ohne KI, ohne API).

1. In der Search Console: Leistung → Suchergebnisse → Zeitraum „3 Monate“ → Exportieren → „CSV herunterladen“.
2. ZIP-Datei nach docs/growth/data/ legen (z. B. docs/growth/data/gsc-2027-01.zip).
3. python3 tools/gsc-report.py docs/growth/data/gsc-2027-01.zip

Ausgabe (Markdown, zum Einfügen in weekly-report.md):
- Summen (Klicks, Impressionen, CTR, Ø Position)
- Seiten nach Impressionen
- Chancen: Suchanfragen auf Position 5–20 mit Impressionen (Inhalt vertiefen)
- CTR-Kandidaten: viele Impressionen, wenig Klicks (Title/Description prüfen)
- Suchanfragen mit Verkaufsabsicht (Schlüsselwörter unten)
Versteht deutsche und englische Exporte.
"""
import csv
import io
import sys
import zipfile

INTENT = ("verkaufen", "ankauf", "ohne makler", "wir kaufen", "verkauf", "erben", "geerbt", "erbengemeinschaft", "vermietet", "sanierungs", "leerstehend")


def num(v):
    v = (v or "").strip().replace("%", "").replace(" ", "")
    if "," in v and "." in v:
        v = v.replace(".", "").replace(",", ".")
    else:
        v = v.replace(",", ".")
    try:
        return float(v)
    except ValueError:
        return 0.0


def read_table(zf, names):
    for n in zf.namelist():
        if n.split("/")[-1] in names:
            text = zf.read(n).decode("utf-8-sig")
            rows = list(csv.reader(io.StringIO(text)))
            return [dict(zip(["key", "klicks", "impr", "ctr", "pos"], r)) for r in rows[1:] if r]
    return []


def main(path):
    with zipfile.ZipFile(path) as zf:
        queries = read_table(zf, {"Suchanfragen.csv", "Queries.csv"})
        pages = read_table(zf, {"Seiten.csv", "Pages.csv"})
    for r in queries + pages:
        r["klicks"], r["impr"], r["pos"] = num(r["klicks"]), num(r["impr"]), num(r["pos"])
    if not queries and not pages:
        sys.exit("Keine Suchanfragen.csv/Seiten.csv im Export gefunden.")

    k = sum(r["klicks"] for r in pages); i = sum(r["impr"] for r in pages)
    pos = sum(r["pos"] * r["impr"] for r in pages) / i if i else 0
    print(f"## Search Console – {path}\n")
    print(f"Klicks {k:.0f} · Impressionen {i:.0f} · CTR {100 * k / i if i else 0:.1f} % · Ø Position {pos:.1f}\n")

    print("### Seiten\n| Seite | Klicks | Impr. | Pos. |\n|---|---|---|---|")
    for r in sorted(pages, key=lambda r: -r["impr"])[:10]:
        print(f"| {r['key'].replace('https://www.da-silva-invest.de', '')} | {r['klicks']:.0f} | {r['impr']:.0f} | {r['pos']:.1f} |")

    print("\n### Chancen: Position 5–20 (Inhalt vertiefen)")
    for r in sorted([r for r in queries if 5 <= r["pos"] <= 20], key=lambda r: -r["impr"])[:10]:
        print(f"- {r['key']} – Pos. {r['pos']:.1f}, {r['impr']:.0f} Impr.")

    avg_ctr = k / i if i else 0
    print("\n### CTR-Kandidaten (Title/Description prüfen)")
    for r in sorted([r for r in queries if r["impr"] >= 50 and r["klicks"] / r["impr"] < avg_ctr / 2], key=lambda r: -r["impr"])[:10]:
        print(f"- {r['key']} – {r['impr']:.0f} Impr., {r['klicks']:.0f} Klicks")

    print("\n### Suchanfragen mit Verkaufsabsicht")
    for r in sorted([r for r in queries if any(w in r["key"].lower() for w in INTENT)], key=lambda r: -r["impr"])[:15]:
        print(f"- {r['key']} – Pos. {r['pos']:.1f}, {r['impr']:.0f} Impr., {r['klicks']:.0f} Klicks")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
