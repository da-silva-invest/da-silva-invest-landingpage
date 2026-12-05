#!/usr/bin/env python3
"""
Wettbewerber-Beobachtung ohne KI und ohne kostenpflichtige Tools: vergleicht die öffentlichen Sitemaps
der Wettbewerber mit dem gespeicherten Stand in docs/growth/competitor-snapshot.json und meldet neue URLs.

  python3 tools/competitor-watch.py            # Markdown-Abschnitt für den Wochenbericht
  python3 tools/competitor-watch.py --update   # Snapshot aktualisieren (danach committen)
"""
import gzip, json, pathlib, re, sys, time, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
SNAP = ROOT / "docs/growth/competitor-snapshot.json"
SITES = ["wuerttemberger-wohnkonzepte.de", "papakaufthaus.de", "www.siess-immobilien.de",
         "edelbach-grundbesitz.de", "www.brimmobilien.de", "immobilienankauf-bw.de"]
UA = {"User-Agent": "Mozilla/5.0 (compatible; da-silva-invest-monitor/1.0)"}
MAX_URLS = 3000  # sehr große (programmatische) Sitemaps nur zählen, nicht vollständig speichern


def get(url):
    try:
        b = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20).read(20_000_000)
        return gzip.decompress(b).decode("utf-8", "replace") if url.endswith(".gz") else b.decode("utf-8", "replace")
    except Exception:
        return ""


def sitemap_urls(site):
    robots = get(f"https://{site}/robots.txt")
    queue = re.findall(r"(?im)^sitemap:\s*(\S+)", robots) or [f"https://{site}/sitemap.xml", f"https://{site}/sitemap_index.xml"]
    urls, seen = set(), set()
    while queue and len(seen) < 60:
        sm = queue.pop(0)
        if sm in seen:
            continue
        seen.add(sm)
        body = get(sm)
        locs = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", body)
        (queue.extend if "<sitemapindex" in body else urls.update)(locs)
        time.sleep(0.3)
    return sorted(urls)


def main():
    old = json.loads(SNAP.read_text()) if SNAP.exists() else {}
    new, lines = {}, ["### Wettbewerber (Sitemaps)", "| Wettbewerber | URLs | neu seit Snapshot |", "|---|---|---|"]
    details = []
    for site in SITES:
        urls = sitemap_urls(site)
        stored = urls if len(urls) <= MAX_URLS else []
        new[site] = {"count": len(urls), "urls": stored}
        prev = old.get(site, {})
        if prev.get("urls") and stored:
            added = sorted(set(stored) - set(prev["urls"]))
            lines.append(f"| {site} | {len(urls)} | {len(added)} |")
            details += [f"- {u}" for u in added[:10]]
        else:
            diff = len(urls) - prev.get("count", len(urls))
            lines.append(f"| {site} | {len(urls)} | {'+' if diff >= 0 else ''}{diff} (nur Anzahl) |")
    print("\n".join(lines))
    if details:
        print("\nNeue Wettbewerber-Seiten (max. 10 je Seite):\n" + "\n".join(details))
    if "--update" in sys.argv:
        SNAP.write_text(json.dumps(new, ensure_ascii=False, indent=1))
        print(f"\nSnapshot aktualisiert: {SNAP.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
