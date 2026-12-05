# Warum vor dem 05.12.2026 keine Anfragen in Make ankamen (Diagnose)

Untersucht wurde lesend über die Make-Schnittstelle, ohne Änderungen.

**Belegt:**
- Die Website sendet seit dem ersten Commit vom 03.08.2026 an denselben Webhook `3c9vh…` („Immobilienformular“, Szenario „Integration Webhooks“). Die URL war nie falsch.
- Im Make-Protokoll sind am **05.12.2026** drei Aktivierungen und Änderungen des Szenarios über eine Claude-Schnittstelle verzeichnet (13:58, 14:06, 14:07 UTC). Das spricht dafür, dass das Szenario **vorher nicht aktiv** war oder erst an diesem Tag fertig eingerichtet wurde.
- Direkt nach den Aktivierungen liefen drei Ausführungen: 13:58 Fehler (Excel-Tabelle nicht gefunden, 404), 14:06 Fehler (Mailversand abgelehnt: „domain does not accept mail / invalid MX“), 14:08 erfolgreich. Seitdem laufen alle Anfragen erfolgreich durch (18:29 Test Claude, 18:47 Test Scar).
- Make Free speichert Ausführungen **nur 7 Tage**. Ältere Daten gibt es dort nicht.

**Schlussfolgerung (Hypothese, nicht abschließend belegbar):**
Ist ein Szenario inaktiv, nimmt der Webhook Anfragen trotzdem an. Er antwortet mit „Accepted“, und der Besucher sieht die Erfolgsmeldung. Die Daten landen aber nur in einer Warteschlange mit maximal 50 Einträgen. Bei der Aktivierung am 05.12. wurde diese Warteschlange abgearbeitet. Die zwei fehlgeschlagenen Ausführungen um 13:58 und 14:06 **könnten also echte, wochenlang wartende Anfragen gewesen sein**, aber genauso gut Tests der Einrichtung.

**Geklärt (05.12.2026, Prüfung durch den ersten Thread):** Die Läufe 13:58, 14:06 und 14:08 UTC waren die Reaktivierung mit der Test-Anfrage DSI-20261205-7PMFPD. In der Warteschlange lag nur dieses eine Element. **Echte Anfragen sind dabei nicht verloren gegangen.** Was vor dem 05.12. eventuell an den inaktiven Webhook ging und nicht in der Warteschlange lag, lässt sich nicht rekonstruieren. Eine Prüfung der Make-History ist nicht mehr nötig.

**Außerdem prüfen (Scar oder Daniela):**
- Postfach info@: Anfragen per E-Mail seit August 2026
- Excel „01 Leads“: Einträge vor dem 05.12.
- Mail-Fehler 14:06: Eine Empfängeradresse wurde mit „invalid MX“ abgelehnt. Wahrscheinlich ein Tippfehler in einer Adresse, inzwischen behoben, weil die Ausführungen danach erfolgreich liefen.

**Vorbeugung (bereits aktiv):** Der tägliche Live-Check prüft Formular und Webhook-URL. Er sendet bewusst keine Testanfragen, damit die Lead-Zahlen nicht verfälscht werden. Ob das Szenario aktiv ist, lässt sich ohne Make-Zugang aus GitHub nicht prüfen. Empfehlung: In Make die E-Mail-Benachrichtigung bei Szenariofehlern einschalten, das ist kostenlos.
