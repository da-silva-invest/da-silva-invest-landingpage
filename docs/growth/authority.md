# Authority Building: laufender Prozess

Ziel: echte Erwähnungen und Links aus der Region sowie Vertrauenssignale. Daraus sollen Google-Sichtbarkeit und direkte Anfragen entstehen.
Status-Tabelle: `opportunities.csv`. Texte: `outreach/vorlagen.md`. Monatlicher Check: `/competitor-scan`.

## Ablauf (monatlich, ca. 1 Stunde für Daniela, Vorbereitung durch Claude)
1. **Identifizieren:** Claude sucht neue kostenlose Möglichkeiten (Verzeichnisse, Verbände, Presse, Partner) und trägt sie in `opportunities.csv` ein.
2. **Qualifizieren:** Ist die Möglichkeit kostenlos, seriös, regional und passt sie zum Ankaufsprofil? Ungeeignetes wird mit Begründung verworfen.
3. **Vorbereiten:** Claude schreibt einen individuellen Text oder Eintrag in `outreach/<name>.md`.
4. **Freigeben und umsetzen:** Daniela oder Scar prüft und versendet bzw. trägt selbst ein. Konten legt nur Scar an.
5. **Dokumentieren:** Ergebnis (Link erhalten, Gespräch, Lead) kommt in `opportunities.csv`. Neue Links erscheinen in GSC unter „Links“.

## Priorisierung nach Lead-Potenzial pro Stunde von Scar (Stand 05.12.2026, Scars Vorgabe: skalierbar, digital, automatisierbar)

| # | Maßnahme | Lead-Potenzial | Scars Zeit | Automatisierbar | Kosten | Status |
|---|---|---|---|---|---|---|
| 1 | Organische Top-3 mit Zielseiten (Böblingen/Sindelfingen zuerst, dann Stuttgart, Reutlingen, Tübingen, Nürtingen, Esslingen) | sehr hoch | 0 | ja (Claude + Wochenbericht) | 0 € | 6 Seiten live, laufend |
| 2 | Google-Unternehmensprofil (Servicegebiet) | sehr hoch | ca. 10 min (Verifizierung) | Einrichtung durch Claude im Browser | 0 € | läuft im Search-Console-Thread |
| 3 | IndexNow (Bing, Copilot, Yandex) bei jeder Sitemap-Änderung | mittel | 0 | **vollautomatisch** (GitHub Action) | 0 € | **aktiv seit 05.12.**, 8 URLs gemeldet (Antwort 202) |
| 4 | Google-Bewertungen echter Verkäufer | hoch | 5 min je Ankauf | Vorlage fertig | 0 € | wartet auf Profil |
| 5 | KI-Suche: konsistente Firmendaten, strukturierte Daten, zitierfähige Fakten, Indexierung in Bing | mittel–hoch | 0 | ja | 0 € | laufend |
| 6 | Bing Places / Apple Business Connect (Import aus Google-Profil) | niedrig–mittel | je 5 min | teilweise | 0 € | nach 2 |
| 7 | Kostenlose Ankaufsgesuche auf Portalen | mittel | 0 nach Einrichtung | teilweise (Texte durch Claude) | **prüfen** | Bedingungen für gewerbliche Anbieter z. B. bei kleinanzeigen.de noch nicht geklärt |
| 8 | Tippgeber-/Maklerprogramm (digital, Formular + automatische Erfassung) | hoch | 30 min Entscheidung | ja (Make nach Freigabe) | 0 € vorab | Entwurf für Anwalt fertig |
| 9 | Kostenlose Basiseinträge in Verzeichnissen (Gelbe Seiten, Das Örtliche, 11880) | niedrig | je 10 min | nein | 0 € | nachrangig |
| 10 | Haus & Grund, Vorträge, Einzelkooperationen | niedrig im Verhältnis zur Zeit | hoch | nein | 0 € | **nachrangig (Scar, 05.12.), wird nicht weiter verfolgt** |

## Frühere Detailliste (Referenz)


| # | Maßnahme | URL | Voraussetzung | Kosten | Aufwand | Nutzen | Status |
|---|---|---|---|---|---|---|---|
| 1 | Google-Unternehmensprofil (Servicegebiet) | https://business.google.com | Google-Konto (vorhanden), Verifizierung | 0 € | 45 min | sehr hoch | Texte fertig, **Scar** |
| 2 | Google-Bewertungen echter Verkäufer | Google-Profil | Profil verifiziert, nach jedem Ankauf fragen | 0 € | 5 min je Ankauf | hoch | wartet auf 1 |
| 3 | Bing Places (Import aus Google) | https://www.bingplaces.com | Profil aus 1 | 0 € | 10 min | mittel (Bing, Copilot) | wartet auf 1 |
| 4 | Apple Business Connect | https://businessconnect.apple.com | Apple-Konto | 0 € | 20 min | niedrig–mittel | optional (Mindestinfrastruktur) |
| 5 | Haus & Grund Böblingen: Fachbeitrag oder Vortrag beim Infoabend anfragen | https://www.hausundgrund.de/verein/haus-grund-boeblingen-und-umgebung-ev | Freigabe Scar, Kontakt durch Daniela | 0 € | 1 h | hoch (über 3.000 Eigentümer) | Freigabe offen |
| 6 | Haus & Grund Sindelfingen: dasselbe | https://www.hausundgrund.de/verein/haus-grund-sindelfingen-ev | wie 5 | 0 € | 1 h | mittel–hoch | Freigabe offen |
| 7 | Hausverwaltungen: Brief + Anruf (5 im Monat) | Kandidaten in `opportunities.csv` | Vorlage 1 | Porto | 30 min je Kontakt | hoch | Vorlage fertig |
| 8 | Basiseinträge Gelbe Seiten / Das Örtliche / 11880 | gelbeseiten.de, dasoertliche.de, 11880.com | gleiche Firmendaten wie im Google-Profil, keine Zusatzpakete | 0 € | je 15 min | niedrig–mittel (Firmendaten-Konsistenz, Links meist nofollow) | nach 1 |
| 9 | Kostenlose Ankaufsgesuche („Wir suchen Mehrfamilienhaus im Kreis Böblingen“) | z. B. kleinanzeigen.de (Kategorie Immobilien, Gesuche) | **Nutzungsbedingungen für gewerbliche Anbieter prüfen**, nur wenn kostenlos und zulässig | 0 € | 20 min | mittel (direkte Eigentümer) | prüfen |
| 10 | Lokalpresse (Kreiszeitung Böblinger Bote, SZ/BZ) | krzbb.de, szbz.de | echter Anlass nötig (z. B. Infoabend für Erben, Ankauf eines leerstehenden Hauses) | 0 € | 2 h | unsicher | später, mit Anlass |
| 11 | Tippgeber- und Maklerprogramm | eigene Seite | Geschäftsentscheidung (Prämie nur bei Erfolg) | 0 € vorab | 2 h | hoch | **Entscheidung Scar** |

Bewusst ausgeschlossen: gekaufte Links, Linktausch-Netzwerke, Massen-Verzeichnisse, Kommentar-Spam, Posts in fremden Facebook-Gruppen ohne Erlaubnis der Admins, gefälschte Bewertungen.
