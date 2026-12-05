# Wettbewerbsanalyse und SEO-Gap-Analyse

Stand: 05.12.2026. Erfasst automatisiert über Startseite, `robots.txt` und Sitemaps. Das Skript liegt in `tools/competitor-watch.py`, der Snapshot in `competitor-snapshot.json`.
**Belegt** sind Daten, die direkt von den Websites stammen. **Hypothesen** sind gekennzeichnet.
Rankings, Suchvolumina und Backlinks lassen sich ohne kostenpflichtige Tools nicht belastbar messen. Sie sind deshalb nicht angegeben.

## Übersicht (belegt)

| Wettbewerber | Fokus und Region (eigene Angabe) | Indexierbare Seiten (Sitemap) | Regionale Seiten | Telefon | Vertrauenssignale | Strukturierte Daten |
|---|---|---|---|---|---|---|
| **wuerttemberger-wohnkonzepte.de** (Benchmark) | Direktankauf, Landkreis Esslingen, Stuttgart, Ludwigsburg | 26, davon ca. 10 echte Inhaltsseiten. Der Rest sind Reste des Website-Themes (z. B. `/portfolio/101-city-blvd/`, `/hello-world/`) | keine | ja (in Description) | ProvenExpert, WhatsApp, „10+“, Referenzobjekte | nur WebSite/Breadcrumb, **kein** LocalBusiness |
| **papakaufthaus.de** | MFH, Raum Reutlingen & Stuttgart | 61, fast alle Themen- und Regionalseiten | 12 (u. a. Stuttgart, Reutlingen, Tübingen, Nürtingen, Esslingen, Metzingen) | ja | Erfahrungen, Fallbeispiele, WhatsApp, Infoabend | LocalBusiness, FAQPage, Person, Service |
| **siess-immobilien.de** | MFH ab 6 WE, Heilbronn–Stuttgart, Angebot in 48 h | 18 | 5 MFH-Stadtseiten, **auch Böblingen/Sindelfingen** | ja | Google-Bewertungen, Referenzen, „für Makler und Verwalter“ | RealEstateAgent, FAQPage |
| **edelbach-grundbesitz.de** | MFH ab 5 WE aus Erbengemeinschaften, Tübingen–Stuttgart | 1 Inhaltsseite | – | ja | „Tippgeber gesucht“, „Makler willkommen“ | Organization, FAQPage |
| **brimmobilien.de** | MFH, Wohn- und Geschäftshäuser, Raum Stuttgart, Entscheidung in 7 Tagen | keine Sitemap | – | ja | „Ausgewählte Transaktionen“ | keine |
| **immobilienankauf-bw.de** | ganz BW, 328 Städte | **34.657** automatisch erzeugte Seiten (Stadt × Situation) | massenhaft | ja | Bewertungen, WhatsApp | Organization, FAQPage |
| hutter.group, grundschmiede.de | Makler mit Ankaufsangebot | – | – | ja | IVD, ProvenExpert, Calendly | umfangreich |
| **da-silva-invest.de** (wir) | Profil siehe `strategy.md` | 2 live, 6 im Review-Branch | 1 (Böblingen, Review) | **nein** | 5 echte Referenzen | LocalBusiness, FAQPage |

## Was Wettbewerber besser machen
1. **Erreichbarkeit:** Alle haben Telefon, die meisten zusätzlich WhatsApp. Bei uns fehlt beides. Das ist der größte Conversion-Nachteil.
2. **Bewertungen:** Württemberger Wohnkonzepte setzt auf ProvenExpert, Siess auf Google-Bewertungen. Wir haben noch keine.
3. **Themenbreite:** Papakaufthaus deckt fast jede Verkaufssituation mit einer eigenen Seite ab, zum Beispiel vermietete Wohnung, Erbanteil, Teilungsversteigerung, Problemmieter, Pflegefall und Sanierungsstau. Dazu kommen Regionalseiten mit Querverlinkung.
4. **Tippgeber- und Maklerprogramme:** Württemberger Wohnkonzepte („Tippgeber werden“, „Extra-Provisionen für Makler“), Edelbach und Siess sprechen Tippgeber, Makler und Verwalter gezielt an. Das ist ein Off-Market-Kanal unabhängig von Google.
5. **Domainalter und Profil (Hypothese):** Die Sichtbarkeit von Württemberger Wohnkonzepte beruht vermutlich eher auf Domainalter, Unternehmensprofil, Bewertungen und Erwähnungen als auf Inhalten. Die Inhalte sind dünn. Belegbar wäre das nur mit Ranking-Daten, die wir nicht haben.

## Schwächen der Wettbewerber, die wir nutzen können
- **Württemberger Wohnkonzepte:** kaum Inhalte, keine Regionalseiten, Theme-Reste in der Sitemap, kein LocalBusiness-Schema, kein Fokus auf Böblingen, Reutlingen oder Tübingen.
- **Siess und Edelbach:** kaufen erst ab 5 bzw. 6 Einheiten. Eigentumswohnungen, Zwei- und Dreifamilienhäuser und kleine Mehrfamilienhäuser sind dort nicht abgedeckt, bei uns schon.
- **immobilienankauf-bw.de:** Die Massen-Stadtseiten sind ein Doorway-Risiko im Sinne der Google-Spam-Richtlinien. Wir setzen auf wenige Seiten mit echten regionalen Quellen und Referenzen.
- **Böblingen/Sindelfingen:** Nur Siess hat dort eine Seite, und nur für Häuser ab 6 Einheiten. Wir sind das einzige Familienunternehmen mit Sitz in Böblingen in diesem Feld. Das ist **unsere stärkste regionale Chance**.

## Gap-Analyse: unsere Prioritäten (Stand 05.12.2026)
| # | Lücke | Maßnahme | Status |
|---|---|---|---|
| 1 | Kein Telefon und kein WhatsApp | Nummer einbauen, im Google-Profil hinterlegen | wartet auf Nummer |
| 2 | Kein Google-Profil, keine Bewertungen | Profil als Servicegebiet anlegen, nach jedem Ankauf um Bewertung bitten | Texte fertig, Scar legt an |
| 3 | Keine Seite zu MFH in Böblingen | `/mehrfamilienhaus-verkaufen-boeblingen/` mit Mietspiegel, BORIS-BW, Marktbericht, Rechner und Referenzen | im Review-Branch |
| 4 | Keine Seite zu vermieteten Wohnungen (Autocomplete: Sperrfrist, Vorkaufsrecht, Mieter …) | `/vermietete-eigentumswohnung-verkaufen/` | im Review-Branch, Rechtsaussagen prüfen |
| 5 | Ratgeber zu MFH und Erbe noch nicht live | fachliche Prüfung, dann Livegang | wartet |
| 6 | Kein Tippgeber- oder Maklerprogramm | Geschäftsentscheidung: Prämie nur bei erfolgreichem Ankauf, also ohne Vorabkosten | **Entscheidung Scar** |
| 7 | Weitere Regionalseiten (Reutlingen, Tübingen, Stuttgart) | erst wenn echte regionale Inhalte vorliegen (Referenzen sind vorhanden für Reutlingen, Tübingen, Stuttgart-West, Nürtingen) und GSC Nachfrage zeigt | Backlog |
