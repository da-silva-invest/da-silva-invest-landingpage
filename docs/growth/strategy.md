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

## Projektsteuerung: 10 Workstreams (zentrale Übersicht, Stand 05.12.2026)

Dies ist die **einzige** Projektübersicht. Details stehen in den verlinkten Dateien, hier steht nichts doppelt.
**KPI:** qualifizierte Off-Market-Immobilienangebote pro Monat. Aktueller Wert: **0 bestätigt.** Vor dem 05.12. **nicht messbar**, siehe `make-diagnose.md`.
Sekundäre KPIs (Top-3/Top-10, Impressionen, Klicks, indexierte Zielseiten, Backlinks, Conversion-Rate, Qualifizierungsquote, Ankäufe) liefert der Montagsbericht. Alle Werte sind dort **noch leer**, die ersten GSC-Daten kommen ab ca. 08.12.
Testanfragen zählen nie. Die Liste der bekannten Tests steht in `lead-attribution.md`.
Persönlicher Aufwand Scar/Daniela: Ziel unter 1 h pro Woche. Zusätzliche Kosten: **0 €**.

Status-Legende: ✅ erledigt · 🔄 läuft · ⏸ blockiert · 🤖 vollautomatisch · 🧠 braucht Claude-Session · 👤 braucht Scar/Daniela

### 1. Website & technische Infrastruktur
- **Ziel:** schnelle, fehlerfreie, sichere Seite mit funktionierendem Formular.
- **Status:** ✅ live (`main`), 11 Seiten, Lighthouse mobil 95–98, Live-Check 🤖 täglich grün.
- **Erledigt:** Security-Header, 404, `.vercelignore` (interne Dateien nicht öffentlich), Tests (SEO-Check, Formular, Rechner), Rollback-Prozess (`livegang.md`).
- **Offen:** Impressum/Datenschutz-Korrektur (⏸ 👤 Rechtsfragen: Löschfrist, USt-IdNr., AVV Make/Microsoft, Bildrechte; ergänzen um Lead-Attribution).
- **Priorität:** mittel. **Abhängigkeit:** Antworten Scar. **Messbar:** Live-Check grün, 0 Ausfälle.
- **Nächste Maßnahme:** keine aktive Arbeit nötig, Überwachung 🤖.
- **Automatisierung:** hoch (`uptime.yml`, `qa.yml`). **Entscheidung Scar:** Rechtsfragen beantworten.

### 2. Markenaufbau
- **Ziel:** eine Marke „da Silva Invest“, überall identisch.
- **Status:** ✅ Markenzeile „da Silva Invest – eine Marke der m² GmbH“ auf allen Seiten. Die Holding wird öffentlich nicht genannt.
- **Offen:** 👤 Telefonnummer und Porträtfoto (nachgereicht). Gleiche Firmendaten in Google-Profil, Bing und Verzeichnissen.
- **Priorität:** hoch (Vertrauen). **Messbar:** einheitliche Firmendaten in allen Profilen.
- **Nächste Maßnahme:** Nummer und Foto einbauen, sobald geliefert (🧠, 10 Min.).

### 3. SEO & Wettbewerbsanalyse
- **Ziel:** Top 3 für Suchanfragen mit Verkaufsabsicht. Benchmark: Württemberger Wohnkonzepte, dazu papakaufthaus.de.
- **Status:** 🔄 Analyse fertig (`competitors.md`), 243 Keywords (`keywords.csv`), Wettbewerber-Monitoring 🤖 wöchentlich.
- **Offen:** Ranking-Daten (⏸ GSC ab ca. 08.12.).
- **Priorität:** sehr hoch. **Messbar:** Top-3/Top-10-Anzahl im Montagsbericht.
- **Nächste Maßnahme:** nach den ersten GSC-Daten Seiten mit Position 4–20 vertiefen (🧠).

### 4. Content & regionale Landingpages
- **Ziel:** pro wirtschaftlich relevanter Suchintention eine Seite mit echtem Mehrwert, ohne Doorway-Seiten.
- **Status:** ✅ 6 Seiten live: MFH Böblingen/Sindelfingen, Immobilienankauf Stuttgart, MFH verkaufen, vermietete ETW, geerbte Immobilie, sanierungsbedürftiges Haus (`content-registry.csv`).
- **Offen:** Regionalseiten Reutlingen, Tübingen, Esslingen/Nürtingen erst mit belegten amtlichen Regionaldaten (Reutlingen noch nicht gefunden). Steuer-Satz zum Erbe nach Steuerberater-Prüfung wieder aufnehmen (optional).
- **Priorität:** hoch. **Messbar:** indexierte Zielseiten, Impressionen je Seite.
- **Nächste Maßnahme:** Regionaldaten für Esslingen/Nürtingen und Tübingen recherchieren, nächste Seite nur bei echtem Mehrwert (🧠).

### 5. Local SEO & Google-Unternehmensprofil
- **Ziel:** Sichtbarkeit in Maps und im Local Pack in der Ankaufsregion.
- **Status:** 🔄 Einrichtung läuft in einem eigenen Thread, wartet auf Scars Bestätigung am Mac. Die Berechtigung als Servicegebiet-Unternehmen ist geprüft (`reichweite-plan.md`).
- **Offen:** 👤 Verifizierung (meist kurzes Video). Danach Bing Places per Import.
- **Priorität:** sehr hoch. **Messbar:** Profil verifiziert, Aufrufe, Anrufe und Website-Klicks aus dem Profil.
- **Nächste Maßnahme:** nach der Verifizierung Referenzfotos und Leistungen ergänzen (🧠).

### 6. Authority Building & Backlinks
- **Ziel:** hochwertige regionale Erwähnungen und Links bei minimalem Aufwand für Scar.
- **Status:** 🔄 Priorisiert nach Lead-Potenzial pro Stunde (`authority.md`). IndexNow 🤖 aktiv. Kooperationen wie Haus & Grund sind nachrangig.
- **Offen:** Bewertungen (wartet auf Profil), Bedingungen für kostenlose Ankaufsgesuche auf Portalen prüfen (🧠).
- **Priorität:** mittel–hoch. **Messbar:** neue Backlinks (GSC „Links“, monatlich), Bewertungen.
- **Nächste Maßnahme:** Portalbedingungen klären, zulässige Gesuche vorbereiten (🧠).

### 7. KI-Suchmaschinen-Sichtbarkeit
- **Ziel:** in Antworten von ChatGPT, Copilot, Perplexity und Google AI als Ankäufer der Region genannt werden.
- **Status:** 🔄 Bing-Indexierung (Import aus GSC und IndexNow 🤖), strukturierte Daten (LocalBusiness, FAQ, Breadcrumb), zitierfähige Fakten (Ankaufsprofil, amtliche Quellen).
- **Offen:** einheitliche Firmendaten in externen Profilen (hängt an 5).
- **Priorität:** mittel. **Messbar:** stichprobenartige Abfragen in KI-Suchen (monatlich, 🧠), Referrer „chatgpt.com“ u. a. über die Lead-Attribution.
- **Nächste Maßnahme:** monatlicher Stichproben-Check mit festen Testfragen (🧠).

### 8. Leadgenerierung & Conversion
- **Ziel:** möglichst viele Eigentümer bringen Formular, Kurzanfrage oder Empfehlung bis zum Abschluss.
- **Status:** ✅ Kurzanfrage, Empfehlungsblock und Referenzen live. 🔄 Lead-Attribution fertig auf `review/lead-attribution`. ⏸ Tippgeber-Programm im Entwurf.
- **Offen:** 👤 Freigabe der Lead-Attribution und danach das Feld-Mapping in Make. 👤 Tippgeber-Modell (Staffel oder 0,4 %) und Anwaltsprüfung. 👤 Telefonnummer (WhatsApp).
- **Priorität:** sehr hoch. **Messbar:** Conversion-Rate (Anfragen pro Besucher), Qualifizierungsquote.
- **Nächste Maßnahme:** nach der Freigabe Attribution live schalten (🧠, 10 Min.).

### 9. Automatisierung & Growth-Loops
- **Ziel:** so viel wie möglich läuft ohne Mensch und ohne Kosten.
- **Status (ehrlich, Details in `automatisierung.md`):**
  - 🤖 täglicher Live-Check
  - 🤖 Tests bei jeder Änderung
  - 🤖 Montagsbericht (GSC, Rankings, Wettbewerber, Maßnahmen, nächste Schritte)
  - 🤖 IndexNow
  - 🧠 Inhalte, Recherche neuer Reichweitenkanäle, KI-Such-Checks
  - 👤 monatliche Lead-Zahlen
- **Loop:** MEASURE (Montagsbericht) → ANALYZE/PRIORITIZE (Abschnitt „nächste Maßnahmen“) → IMPLEMENT/TEST (Review-Branch, `qa.yml`) → REVIEW (Agent `growth-reviewer`) → LEARN (`decisions.md`, `experiments.md`).
- **Grenze:** Claude arbeitet nur in aktiven Sessions. Ohne Session laufen nur die 🤖-Teile.

### 10. Erfolgsmessung & Skalierung
- **Ziel:** belegen, welche Maßnahmen qualifizierte Angebote bringen, und diese ausbauen.
- **Status:** Baseline dokumentiert (`baseline-2026-12-05.md`). Wochenbericht 🤖 mit Kennzeichnung fehlender Daten.
- **Offen:** 👤 monatlich `leads.csv` (echt, qualifiziert, Test, Spam, Quellen). Lead-Attribution live schalten (siehe 8).
- **Messbar:** qualifizierte Angebote pro Monat und Quelle.
- **Skalierung:** Erfolgreiche Seitentypen (z. B. Böblingen) erst nach messbarem Erfolg auf weitere Orte übertragen.

## Zwingende Entscheidungen von Scar (gebündelt)
1. Freigabe der Lead-Attribution und danach das Feld-Mapping in Make.
2. Tippgeber: Staffel oder 0,4 %. Anwaltsprüfung beauftragen (kostenpflichtig, Freigabe nötig).
3. Telefonnummer und Foto liefern.
4. Rechtsfragen zu Impressum und Datenschutz.
5. Monatliche Lead-Zahlen eintragen (1 Minute).

## Growth-Loops und Automatisierung
Siehe `automatisierung.md` (was tatsächlich läuft) und `decisions.md` (Entscheidungen).
