# Lead-Attribution und Erfolgsmessung (ohne Cookies, ohne Zusatzdienste)

## Was das Formular zusätzlich mitsendet
Auf dem Branch `review/lead-attribution`, **nicht live**.

| Feld | Inhalt | Beispiel |
|---|---|---|
| `herkunftSeite` | Seite, von der die Anfrage kam: `?quelle=` aus Ratgeber-Links, sonst der Pfad | `mehrfamilienhaus-verkaufen-boeblingen` |
| `herkunftReferrer` | nur die **Domain** der vorherigen Seite: `google.com`, `bing.com`, `intern` oder `direkt` | `google.com` |
| `utmSource`, `utmMedium`, `utmCampaign` | Kampagnen-Parameter, falls vorhanden, z. B. aus QR-Code, Signatur oder Google-Profil | `google-profil` |
| `anfrageTyp` | `test`, wenn Name oder Freitext das Wort „Test“ enthält, sonst `echt` | `test` |

- Es wird **nichts im Browser gespeichert**: keine Cookies, kein Local Storage. Damit ist keine Einwilligung nach TDDDG § 25 nötig.
- Die Werte entstehen nur beim Absenden des Formulars und gehen mit der Anfrage an Make.
- Kurzanfragen per E-Mail tragen die Seite im Betreff, z. B. „Kurzanfrage Immobilie Stuttgart (immobilienankauf-stuttgart)“.
- **Datenschutzerklärung:** Bei der anstehenden Überarbeitung einen Satz ergänzen: „Mit Ihrer Anfrage übermitteln wir die Seite, über die Sie uns kontaktiert haben, sowie die Domain der zuvor besuchten Website.“

## Was in Make ergänzt werden muss (macht Scar oder Daniela, Claude ändert Make nicht)
1. Die Excel-Tabelle „01 Leads“ um die Spalten **Herkunft Seite, Herkunft Referrer, UTM Source, UTM Campaign, Anfragetyp, Qualifiziert (ja/nein), Spam (ja/nein)** erweitern.
2. Im Szenario „Integration Webhooks“ im Modul „Excel – Add a Table Row“ die neuen Felder zuordnen. Make erkennt sie nach der ersten Anfrage mit den neuen Feldern automatisch.
3. Optional die Felder auch in die E-Mail an info@ aufnehmen.

## Klassifizierung (manuell, 1 Minute pro Anfrage, durch Daniela)
- **Test:** `anfrageTyp = test` oder eigene Testanfrage → zählt nicht
- **Spam:** offensichtlich unsinnig oder werblich → zählt nicht
- **Echte Anfrage:** Eigentümer mit konkretem Objekt
- **Qualifiziertes Angebot (North Star):** echte Anfrage im Ankaufsgebiet, passende Objektart, Eigentümer erreichbar und verkaufsbereit

## Monatliche Übertragung in den Wochenbericht
In `docs/growth/leads.csv` jeden Monat eine Zeile eintragen: `monat, anfragen_echt, qualifiziert, test, spam, quellen`.
Der Montagsbericht zeigt die letzte Zeile als North-Star-Kennzahl. Testanfragen und Spam sind dabei ausgeschlossen.

## Bekannte Testanfragen (ausgeschlossen)
- 05.12.2026, 13:58/14:06/14:08 UTC: Reaktivierung des Szenarios, Test-ID DSI-20261205-7PMFPD
- 05.12.2026, 18:29 UTC: Claude, ID DSI-20261205-6NL4NM
- 05.12.2026, 18:47 UTC (19:47 MEZ): Scar, Test
