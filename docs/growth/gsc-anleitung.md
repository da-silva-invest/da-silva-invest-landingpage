# Google Search Console einrichten (da-silva-invest.de)

> **Stand 05.12.2026: erledigt.** Domain-Property `da-silva-invest.de` per TXT-Eintrag bei IONOS bestätigt, Sitemap `https://www.da-silva-invest.de/sitemap.xml` eingereicht (Erfolgreich, 4 Seiten), Indexierung der Startseite beantragt. Den TXT-Eintrag `google-site-verification=…` bei IONOS nie löschen. Die Schritte unten dienen nur noch als Referenz.

Eure Infrastruktur, Stand 05.12.2026, per DNS-Abfrage geprüft:
- **Domain und DNS liegen bei IONOS.** Die Nameserver sind `ns10xx.ui-dns.*`, die Mails laufen über `mx00/mx01.ionos.de`.
- **Die Website liegt bei Vercel.** Der A-Eintrag zeigt auf Vercel, `www` ist ein CNAME auf `vercel-dns`.
- Den DNS-Eintrag zur Verifizierung setzt ihr deshalb **bei IONOS**, nicht bei Vercel.

Dauer: etwa 15 Minuten plus Wartezeit, bis die DNS-Änderung wirkt (meist wenige Minuten, maximal 24 Stunden).

## 1. Domain-Property anlegen
1. Öffnet https://search.google.com/search-console und meldet euch mit dem Google-Konto an, das dauerhaft zur Firma gehört. Nehmt kein privates Konto.
2. Klickt auf „Property hinzufügen“ und wählt links **„Domain“**.
3. Gebt `da-silva-invest.de` ein, ohne `www` und ohne `https`. Diese Property erfasst alle Varianten.
4. Google zeigt einen TXT-Eintrag an, zum Beispiel `google-site-verification=abc123…`. Kopiert ihn und lasst das Fenster offen.

## 2. TXT-Eintrag bei IONOS setzen
1. Meldet euch unter https://login.ionos.de an.
2. Öffnet **Domains & SSL** und klickt bei `da-silva-invest.de` auf das Zahnrad, dann auf **DNS**.
3. Wählt **Record hinzufügen** und dort **TXT**.
4. Füllt die Felder so aus:
   - **Hostname:** `@` oder das Feld leer lassen.
   - **Wert:** den kopierten Text `google-site-verification=…`.
   - **TTL:** Standard lassen.
5. Speichert den Eintrag.
6. **Löscht oder ändert keine bestehenden Einträge.** Der vorhandene TXT-Eintrag `MS=…` und der SPF-Eintrag `v=spf1 …` bleiben stehen. Sie sind für Microsoft und den Mailversand nötig. Auch die A- und CNAME-Einträge für Vercel bleiben unverändert.

## 3. Bestätigen
Klickt in der Search Console auf **„Bestätigen“**. Schlägt das fehl, wartet 30 Minuten und versucht es noch einmal.
Den TXT-Eintrag danach **nicht löschen**, sonst geht die Verifizierung verloren.

## 4. Sitemap einreichen
Klickt links auf **Sitemaps**, gebt `https://www.da-silva-invest.de/sitemap.xml` ein und klickt auf **Senden**.
Die zwei Ratgeber stehen erst nach dem Livegang in der Sitemap. Ihr müsst sie danach nicht erneut einreichen, Google liest die Sitemap selbst wieder ein.

## 5. Bing Webmaster Tools (5 Minuten)
1. Öffnet https://www.bing.com/webmasters und meldet euch an.
2. Wählt **„Aus Google Search Console importieren“**. Bing übernimmt dann die Property und die Sitemap automatisch.

## 6. Zugriff für Auswertungen
- Zum Teilen: Search Console → **Einstellungen** → **Nutzer und Berechtigungen** → Nutzer hinzufügen, Berechtigung „Eingeschränkt“.
- Automatisch (kostenlos, empfohlen): `GSC_KEY_FILE=~/.config/gsc/dienstkonto.json python3 tools/gsc-fetch.py --report` holt die letzten 90 Tage über die Search-Console-API und erzeugt dieselbe ZIP-Datei wie der Export. Einrichtung des Dienstkontos steht im Kopf von `tools/gsc-fetch.py`.
- Manuell, für den Monatsbericht: Öffnet **Leistung** → **Suchergebnisse**, stellt den Zeitraum auf **3 Monate** und wählt **Exportieren** → **CSV herunterladen**. Legt die ZIP-Datei unter `docs/growth/data/` ab. Ausgewertet wird sie mit `python3 tools/gsc-report.py <datei>` oder `/growth-weekly`.

## Was ihr nach der Einrichtung seht
Die ersten Daten erscheinen nach 2 bis 3 Tagen. Belastbare Aussagen über Rankings sind erst nach 4 bis 8 Wochen möglich.
