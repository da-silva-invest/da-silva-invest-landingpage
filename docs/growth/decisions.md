# Entscheidungen

Format: Datum · Entscheidung · Begründung · Rückgängig machen

- **2026-12-05 · Keine massenhaften Stadtseiten.** Google stuft austauschbare Ortsseiten als Doorway ein. Regionale Seiten erst, wenn GSC Nachfrage zeigt und echter lokaler Inhalt (Referenzen, Marktwissen) vorliegt.
- **2026-12-05 · Erbe und Erbengemeinschaft auf einer Seite.** Gleiche Zielgruppe, überlappende Suchintention; zwei Seiten würden sich kannibalisieren. Rückgängig: Abschnitt auslagern, wenn GSC getrennte Nachfrage zeigt.
- **2026-12-05 · Ratgeber unter `/<slug>/` (Ordner mit index.html).** Saubere URLs ohne Umstellung bestehender `.html`-URLs (kein Redirect-Risiko). Assets mit absoluten Pfaden (`/css/...`).
- **2026-12-05 · Impressum/Datenschutz aus der Sitemap entfernt.** Sie sind `noindex`; eine Sitemap soll nur indexierbare URLs enthalten.
- **2026-12-05 · Kein Content-Security-Policy-Header.** CCM19 und Meta Pixel laden Skripte dynamisch; eine CSP würde ohne gründliche Tests das Consent-Banner brechen. Später im Report-Only-Modus testen.
- **2026-12-05 · Rechner ohne Datenerfassung.** Ergebnis sofort sichtbar, nichts wird übertragen. Kontaktangebot nur als freiwilliger Link (DSGVO, Vertrauen).
- **2026-12-05 · Agenten auf vier reduziert** statt neun: Technik, Markt/Recherche, Content, Red Team. Analytics, Conversion, Local SEO und Automatisierung sind Aufgaben dieser vier bzw. des Orchestrators. Weniger Agenten = weniger Kontext- und Nutzungskosten.
- **2026-12-05 · Formular unverändert gelassen.** Eine Kurzanfrage würde den Make-Webhook mit neuer Feldstruktur ansprechen. Make darf laut CLAUDE.md nicht verändert oder vorausgesetzt werden → erst nach Freigabe und Prüfung der Make-Zuordnung.
- **2026-12-05 · Red-Team-Review umgesetzt.** Rechner liest deutsches Zahlenformat und fängt unplausible Eingaben ab; Steuer- und Erbrechtstexte präzisiert (Familienheim nur Ehegatte/Kinder, Eigennutzung, Auszahlung von Miterben, Testamentsvollstrecker, Kündigung nach Verkauf). Bild-Cache auf 1 Tag, Hook nur für HTML/XML, Workflows mit Leserechten.
- **2026-12-05 · Kein `trailingSlash` in vercel.json.** Auswirkung auf bestehende `.html`-URLs ist nicht sicher belegt. Nach einem Vercel-Preview mit `curl -I /geerbte-immobilie-verkaufen` prüfen; Canonical verhindert Duplicate Content bis dahin.
- **2026-12-05 · Ratgeber nur nach fachlicher Gegenlesung live.** Rechts- und Steueraussagen sind gegen Gesetzestexte geprüft, aber nicht durch Anwalt/Steuerberater freigegeben.
- **2026-12-05 · Regionale Seiten nur mit echtem lokalem Inhalt.** Erste Regionalseite: Böblingen/Sindelfingen (Sitz, amtliche Quellen, Wettbewerbslücke). Keine Massen-Stadtseiten wie immobilienankauf-bw.de (34.657 Seiten).
- **2026-12-05 · Keyword-Datenbank `keywords.csv`** ersetzt geschätzte Volumina durch Nachfrage-Belege aus Google-Autocomplete; Positionen kommen ab Dezember aus GSC.
- **2026-12-05 · Wochenbericht erweitert** (Leads aus `leads.csv`, Vorperiodenvergleich, Top-3/Top-10, Zielseiten, Wettbewerber-Sitemaps, Maßnahmen aus Git, drei nächste Schritte) – deterministisch, ohne KI.
- **2026-12-05 · Tippgeber-Programm:** Staffel 500/1.000/2.000 € (über 1 Mio. individuell), darf beworben werden; keine Anwaltsprüfung (Scar). Bedingungen grenzen strikt zur Maklertätigkeit ab.
- **2026-12-05 · Lead-Attribution live** (Scar „beides“): Herkunftsseite, Referrer-Domain, UTM, Test-Kennzeichnung, ohne Cookies/Storage.
