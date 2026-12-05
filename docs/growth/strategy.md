# Growth-Strategie da Silva Invest

Stand: 2026-12-05 · Pflege: bei jeder strategischen Änderung aktualisieren, Entscheidungen in `decisions.md` begründen.

## North Star

**Qualifizierte Off-Market-Immobilienangebote pro Monat.**
Qualifiziert = Objekt liegt in der Ankaufsregion, passt zum Ankaufsprofil (Wohnimmobilie), Eigentümer ist erreichbar und verkaufsbereit.
Gemessen wird das in der Lead-Excel in OneDrive („01 Leads“). Diese Datei pflegt das Team, nicht das Repository.

Funnel: Sichtbarkeit (Impressionen) → Klicks → Vertrauen → Anfrage → qualifiziertes Angebot → Ankauf.

## Verbindliches Ankaufsprofil (von Scar bestätigt am 2026-12-05)

Grundlage für **alle** Agenten, Skills, SEO-Maßnahmen und Inhalte. Nichts darüber hinaus behaupten.

| Merkmal | Festlegung |
|---|---|
| Regionen | Stuttgart, Böblingen, Sindelfingen, Reutlingen, Tübingen, Nürtingen, Esslingen und umliegende Regionen im Umkreis von bis zu 50 km |
| Objektarten | Eigentumswohnungen, Zweifamilienhäuser, Dreifamilienhäuser, Mehrfamilienhäuser, Wohn- und Geschäftshäuser |
| Zustand / Situation | vermietet, leerstehend, sanierungsbedürftig, geerbt, unsaniert |
| Mindestgröße | keine (einzelne kleine Wohnungen bis große Mehrfamilienhäuser) |
| Kaufpreisrahmen | wird nicht öffentlich kommuniziert, individuelle Prüfung |
| Zielgruppen | Eigentümer vermieteter MFH · Erben und Erbengemeinschaften · Eigentümer sanierungsbedürftiger Immobilien · Eigentümer vermieteter ETW · Verkäufer ohne Makler · Eigentümer leerstehender Immobilien |
| Positionierung | familiengeführter regionaler Immobilieninvestor; persönlicher, diskreter Direktankauf **auf eigene Rechnung** (nicht „für den eigenen Bestand“: wir entwickeln, teilen auf und verkaufen auch weiter); keine Maklervermittlung; keine Maklerprovision beim Direktankauf durch uns |
| Reaktionszeit | **keine verbindliche Zeitzusage** (z. B. „24 h“) veröffentlichen; Formulierung „so schnell wie möglich“ |
| Tippgeber-/Maklerprogramm | grundsätzlich ja (Scar, 05.12.2026), erfolgsabhängig, ohne Fixkosten; **noch keine Prämienhöhe veröffentlichen** |
| Unternehmen | da Silva Invest – eine Marke der m² GmbH, Herrenberger Str. 18, 71032 Böblingen; Geschäftsführerin Daniela da Silva |
| Referenzen | ausschließlich aus `data/referenzen.json` (freigegebene echte Ankäufe) |

**Noch nicht freigegeben / unbekannt:** Telefonnummer, Porträtfoto, Ankaufsjahre der Referenzen, Kundenstimmen.

## Technische Baseline (2026-12-05)

- Statisches HTML/CSS/JS, kein Framework, kein Build. Hosting Vercel, Auto-Deploy von `main`.
- Formular → Make.com-Webhook (Mail an info@, danach Excel-Zeile in OneDrive). Kein eigenes Backend, keine Datenbank.
- Analytics: Vercel Web Analytics (cookiefrei). Meta Pixel nur nach Einwilligung über CCM19.
- Lighthouse live (Mobil): Performance 98, Barrierefreiheit 100, Best Practices 100, SEO 100. LCP 1,9 s, CLS 0, TBT 0 ms.
  Desktop: 100/100/100/100.
- Redirects ok: `da-silva-invest.de` und `http://` → 308 auf `https://www.`.
- Lücken: keine Security-Header außer HSTS, keine eigene 404-Seite, Sitemap enthielt noindex-Seiten, nur eine indexierbare Inhaltsseite.
- **Nicht verifizierbar ohne Zugang:** Indexierungsstatus, Impressionen, Klicks, Rankings (Google Search Console / Bing Webmaster Tools fehlen), Lead-Zahlen und Lead-Qualität (Excel in OneDrive), Besucherzahlen (Vercel-Dashboard).

## Diagnose: Wo der Engpass liegt

Die Seite ist technisch und gestalterisch bereits sehr gut. Mehr Technik-Optimierung bringt kaum zusätzliche Leads. Die Engpässe sind:

1. **Sichtbarkeit:** Eine einzige Seite kann nur wenige Suchanfragen abdecken. Eigentümer suchen situationsbezogen („geerbtes Haus verkaufen“, „Mehrfamilienhaus verkaufen“), nicht nach „Direktankauf“.
2. **Lokale Präsenz:** Kein Google-Unternehmensprofil bekannt. Für „… in meiner Nähe“- und Kartensuchen ist das der wichtigste kostenlose Hebel.
3. **Vertrauen:** Kein Foto der Ansprechpartnerin, keine Telefonnummer, keine Referenzen. Bei einer Entscheidung über sechs- bis siebenstellige Werte ist das die größte Conversion-Hürde.
4. **Messbarkeit:** Ohne Search Console ist jede SEO-Entscheidung geraten.

## Priorisierte Hebel (Impact auf qualifizierte Leads, Aufwand, Risiko)

| # | Hebel | Impact | Aufwand | Wer | Status |
|---|---|---|---|---|---|
| 1 | Google Search Console + Bing Webmaster Tools einrichten, Sitemap einreichen | Voraussetzung für alles | 20 min | Scar/Daniela | offen |
| 2 | Google-Unternehmensprofil (Servicegebiet, Adresse ggf. ausgeblendet) | hoch | 1 h + Verifizierung | Scar/Daniela | offen |
| 3 | Telefonnummer + Foto Daniela auf der Seite | hoch (Vertrauen) | 30 min nach Lieferung | Claude | wartet auf Daten |
| 4 | Ratgeberseiten für Verkaufssituationen mit echtem Mehrwert | mittel–hoch, wirkt in 2–6 Monaten | je 2–4 h | Claude + Freigabe | 2 Entwürfe fertig |
| 5 | Kaufpreisfaktor-Rechner (Lead-Magnet ohne Datenerfassung) | mittel | erledigt | Claude | Entwurf fertig |
| 6 | Kostenlose Verzeichnisse (Bing Places, Apple, Gelbe Seiten, Das Örtliche) | niedrig–mittel | je 15 min | Scar | offen |
| 7 | Multiplikatoren (Hausverwaltungen, Steuerberater, Erbrechtsanwälte) mit persönlicher Ansprache | hoch pro Kontakt | laufend | Daniela | Entwürfe in Vorbereitung |
| 8 | Niedrigschwelliger Kontaktweg (Rückruf-/Kurzanfrage) | mittel | 2 h + Make-Prüfung | Claude + Freigabe | Hypothese, siehe `experiments.md` |
| 9 | Echte anonymisierte Referenzprojekte | hoch (Vertrauen) | je 1 h | Daniela liefert Fakten | offen |

Bewusst **nicht** gemacht: massenhaft Stadtseiten (Doorway-Risiko laut Google-Spam-Richtlinien), erfundene Bewertungen, gekaufte Links, Kaltakquise per Mail (UWG § 7).

## 30 / 60 / 90 Tage

**Tag 1–30: Fundament und Messbarkeit**
- Branch `growth/fundament` prüfen und freigeben (Security-Header, 404, Sitemap, 2 Ratgeber, Rechner, Tests).
- Search Console + Bing Webmaster Tools verifizieren, Sitemap einreichen. Ab dann wöchentliche Auswertung (`/growth-weekly`).
- Google-Unternehmensprofil anlegen. Kategorie prüfen (z. B. „Immobilienunternehmen“), Servicegebiet = bestätigte Region.
- Telefonnummer, Porträtfoto und Impressum/Datenschutz-Korrektur live bringen.
- Abschlusskriterium: GSC zeigt die indexierten Seiten, GBP ist verifiziert, Formular-Test grün.

**Tag 31–60: Inhalte mit Suchintention**
- Ein bis zwei weitere Ratgeber nur dort, wo eine eigenständige Suchintention besteht (Kandidaten in `content-registry.csv`: vermietete Wohnung verkaufen, sanierungsbedürftige Immobilie verkaufen).
- Startseite um 1–2 anonymisierte Referenzfälle ergänzen, sobald Fakten vorliegen.
- Multiplikatoren-Liste qualifizieren, 5 persönliche Anschreiben vorbereiten (Versand nur durch Daniela).
- Abschlusskriterium: erste Impressionen der Ratgeber in GSC, mindestens 3 Partnergespräche geführt.

**Tag 61–90: Auswerten und nachschärfen**
- Seiten mit Impressionen aber niedriger CTR: Title/Description testen (ein Test pro Seite, mindestens 4 Wochen Laufzeit).
- Formularabbrüche analysieren (nur aggregiert, datensparsam), Kurzanfrage-Experiment entscheiden.
- Regionale Seite erst prüfen, wenn GSC regionale Nachfrage zeigt und echter lokaler Mehrwert vorhanden ist.
- Abschlusskriterium: Bericht mit Leads pro Quelle, Entscheidung „weiter/stoppen“ je Maßnahme.

## Growth-Loops (kompakt)

| Loop | Takt | Werkzeug | Abschlusskriterium |
|---|---|---|---|
| A Technik | bei jeder Änderung + wöchentlich | `node tools/seo-check.mjs`, `python3 tests/form_e2e.py`, Lighthouse | alle Checks grün |
| B Organische Suche | wöchentlich, Änderungen frühestens nach 4 Wochen Daten | GSC-Export, `/growth-weekly` | Hypothese mit Messwert vorher/nachher |
| C Content | monatlich max. 1–2 Seiten | `/content-create` → `/growth-review` | Faktenprüfung bestanden, Freigabe erteilt |
| D Conversion | monatlich | `/growth-audit` (Funnel-Teil), Vercel Analytics | Experiment mit Ergebnis in `experiments.md` |
| E Autorität | monatlich | `/competitor-scan`, `opportunities.csv` | Kontakt vorbereitet, Freigabe, Ergebnis notiert |
| F Meta | quartalsweise | dieses Dokument | unwirksame Maßnahmen gestrichen |

Regeln: max. drei automatische Korrekturversuche pro Problem, keine Inhalte ohne Daten täglich ändern, deterministische Skripte vor LLM-Aufrufen, Stopp bei fehlenden Rechten oder Daten.

## Automatisierung und Zeitplan

| Aufgabe | Wo | Läuft bei ausgeschaltetem Rechner? | Kosten |
|---|---|---|---|
| SEO-Check + Formular-Test bei jedem Push/PR | GitHub Actions (`docs/growth/ci/qa.yml`, Aktivierung siehe README dort) | ja | 0 € (Freikontingent) |
| Tägliche Erreichbarkeit der Live-Seite | GitHub Actions (`docs/growth/ci/uptime.yml`), Mail bei Fehler durch GitHub | ja | 0 € |
| SEO-Check nach jeder Datei-Änderung durch Claude | Claude-Code-Hook (`.claude/settings.json`) | nein, nur in Sessions | 0 € |
| Wöchentliche Analyse | `/growth-weekly` manuell oder Claude Scheduled Task | Scheduled Task: nur wenn Rechner/App läuft | im Claude-Abo |
| Monatlicher Wettbewerbs-Scan | `/competitor-scan` | manuell | im Claude-Abo |

`/loop` nur für begrenzte Aufgaben innerhalb einer Session.
