#!/usr/bin/env python3
"""
Kostenlose, deterministische Auswertung eines Google-Search-Console-Exports (ohne KI, ohne API).

1. In der Search Console: Leistung → Suchergebnisse → Zeitraum „3 Monate“ → Exportieren → „CSV herunterladen“.
2. ZIP-Datei nach docs/growth/data/ legen (z. B. docs/growth/data/gsc-2027-01.zip).
3. python3 tools/gsc-report.py docs/growth/data/gsc-2027-01.zip [vorperiode.zip]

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
import pathlib
import re
import subprocess
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent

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


def load(path):
    with zipfile.ZipFile(path) as zf:
        queries = read_table(zf, {"Suchanfragen.csv", "Queries.csv"})
        pages = read_table(zf, {"Seiten.csv", "Pages.csv"})
    for r in queries + pages:
        r["klicks"], r["impr"], r["pos"] = num(r["klicks"]), num(r["impr"]), num(r["pos"])
    return queries, pages


def totals(pages):
    k = sum(r["klicks"] for r in pages); i = sum(r["impr"] for r in pages)
    return k, i, (sum(r["pos"] * r["impr"] for r in pages) / i if i else 0)


def delta(now, before, fmt="{:+.0f}"):
    return "" if before is None else " (" + fmt.format(now - before) + ")"


def sitemap_paths():
    p = ROOT / "sitemap.xml"
    return re.findall(r"<loc>https://www\.da-silva-invest\.de([^<]*)</loc>", p.read_text()) if p.exists() else []


def leads():
    p = ROOT / "docs/growth/leads.csv"
    if not p.exists():
        return None
    rows = list(csv.DictReader(p.open(encoding="utf-8")))
    return rows[-1] if rows else None


def git_log():
    try:
        out = subprocess.run(["git", "-C", str(ROOT), "log", "--since=8 days ago", "--pretty=- %ad %s", "--date=short"],
                             capture_output=True, text=True, timeout=20).stdout.strip()
        return out or "- keine Commits in den letzten 7 Tagen"
    except Exception:
        return "- Git-Verlauf nicht verfügbar"


def main(path, prev_path=None):
    queries, pages = load(path)
    pq, pp = load(prev_path) if prev_path else (None, None)
    actions = []
    print(f"## SEO-Wochenbericht – {pathlib.Path(path).name}\n")
    print("Fehlende Daten sind mit **fehlt** gekennzeichnet. Alle Werte stammen aus der Search Console (Zeitraum siehe Dateiname).\n")

    # 1. Leads
    print("### 1. Qualifizierte Leads (North Star)")
    l = leads()
    if l:
        print(f"Monat {l.get('monat')}: **{l.get('qualifiziert') or 'fehlt'} qualifizierte Angebote** · {l.get('anfragen_echt') or 'fehlt'} echte Anfragen · "
              f"ausgeschlossen: {l.get('test') or 0} Test, {l.get('spam') or 0} Spam · Quellen: {l.get('quellen') or 'fehlt'}\n")
    else:
        print("**fehlt** – bitte monatlich in `docs/growth/leads.csv` eintragen (monat, anfragen_echt, qualifiziert, test, spam, quellen). "
              "Testanfragen (anfrageTyp = test) und Spam zählen nicht.\n")

    # 2. Klicks und Impressionen
    k, i, pos = totals(pages)
    bk, bi, bpos = totals(pp) if pp else (None, None, None)
    print("### 2. Organische Sichtbarkeit")
    if not queries and not pages:
        print("**fehlt** – noch keine Search-Console-Daten im Zeitraum.\n")
    print(f"Klicks {k:.0f}{delta(k, bk)} · Impressionen {i:.0f}{delta(i, bi)} · CTR {100 * k / i if i else 0:.1f} % · Ø Position {pos:.1f}{delta(pos, bpos, '{:+.1f}')}"
          + ("" if pp else " · Vergleich zur Vorperiode **fehlt**") + "\n")

    # 3. Rankings relevanter Suchanfragen
    rel = [r for r in queries if any(w in r["key"].lower() for w in INTENT)]
    top3 = sum(1 for r in rel if r["pos"] <= 3); top10 = sum(1 for r in rel if r["pos"] <= 10)
    print("### 3. Rankings relevanter Suchanfragen (mit Verkaufsabsicht)")
    print(f"Relevante Suchanfragen mit Impressionen: {len(rel)} · davon Top 3: **{top3}** · Top 10: **{top10}**\n")
    if pq:
        before = {r["key"]: r["pos"] for r in pq}
        moves = sorted([(r["key"], before[r["key"]], r["pos"]) for r in rel if r["key"] in before], key=lambda x: x[2] - x[1])
        if moves:
            print("| Suchanfrage | vorher | jetzt |\n|---|---|---|")
            for q, b, n in (moves if len(moves) <= 10 else moves[:5] + moves[-5:]):
                print(f"| {q} | {b:.1f} | {n:.1f} |")
            print()
    for r in sorted(rel, key=lambda r: -r["impr"])[:10]:
        print(f"- {r['key']} – Pos. {r['pos']:.1f}, {r['impr']:.0f} Impr., {r['klicks']:.0f} Klicks")

    # 4. Zielseiten
    print("\n### 4. Zielseiten in der Suche")
    seen = {r["key"].replace("https://www.da-silva-invest.de", ""): r for r in pages}
    for p_ in sitemap_paths():
        r = seen.get(p_)
        print(f"- {p_}: " + (f"{r['impr']:.0f} Impr., Pos. {r['pos']:.1f}" if r else "**noch keine Impressionen** (Indexierung in GSC prüfen)"))

    # 5. Chancen
    print("\n### 5. Chancen")
    opp = sorted([r for r in rel if 4 <= r["pos"] <= 20], key=lambda r: -r["impr"])[:8]
    for r in opp:
        print(f"- Position 4–20: {r['key']} – Pos. {r['pos']:.1f}, {r['impr']:.0f} Impr.")
    avg_ctr = k / i if i else 0
    low = sorted([r for r in pages if r["impr"] >= 50 and r["klicks"] / r["impr"] < avg_ctr / 2], key=lambda r: -r["impr"])[:5]
    for r in low:
        print(f"- Niedrige CTR: {r['key']} – {r['impr']:.0f} Impr., {r['klicks']:.0f} Klicks")
    if opp:
        actions.append(f"Seite zu „{opp[0]['key']}“ inhaltlich vertiefen (Position {opp[0]['pos']:.1f}, {opp[0]['impr']:.0f} Impressionen).")
    if low:
        actions.append(f"Title und Description von {low[0]['key']} überarbeiten (viele Impressionen, kaum Klicks).")
    if not opp and not low:
        print("- noch keine (zu wenig Daten)")

    # 6. Reichweite und Backlinks
    print("\n### 6. Reichweite und Backlinks")
    print("- Neue Backlinks: **fehlt** – nicht per API verfügbar; monatlich in GSC unter „Links“ prüfen.")
    print("- Neue Reichweitenquellen: siehe Status in `docs/growth/opportunities.csv`.\n")

    # 7. Wettbewerber
    try:
        out = subprocess.run([sys.executable, str(ROOT / "tools/competitor-watch.py")], capture_output=True, text=True, timeout=240).stdout
        print(out.replace("### Wettbewerber", "### 7. Wettbewerber"))
    except Exception:
        print("### 7. Wettbewerber\n**fehlt** – Abruf fehlgeschlagen.\n")

    # 8. Maßnahmen
    print("### 8. Durchgeführte Maßnahmen (Git, letzte 7 Tage)")
    print(git_log() + "\n")

    # 9. Nächste Schritte
    if not l:
        actions.append("Lead-Zahlen des Monats in docs/growth/leads.csv eintragen (sonst ist kein Erfolg messbar).")
    actions.append("Offene Freigaben und Reichweiten-Maßnahmen aus docs/growth/reichweite-plan.md abarbeiten.")
    print("### 9. Die drei wichtigsten nächsten Maßnahmen")
    for n, a_ in enumerate(actions[:3], 1):
        print(f"{n}. {a_}")


if __name__ == "__main__":
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2] if len(sys.argv) == 3 else None)
