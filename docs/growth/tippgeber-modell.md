# Tippgeber- und Maklerprogramm: Modell und Prüfung (Entwurf, nicht veröffentlichen)

Entscheidung Scar (05.12.2026): grundsätzlich ja, erfolgsabhängig, keine Fixkosten. **Prämienhöhen werden noch nicht veröffentlicht.**

## Modell
| | Tippgeber (privat oder gewerblich) | Makler (mit Erlaubnis nach § 34c GewO) |
|---|---|---|
| Leistung | nennt nur Kontakt oder Objekt („Tipp“), keine Verhandlung | vermittelt oder weist nach im Rahmen seiner Maklertätigkeit |
| Voraussetzung für Zahlung | Eigentümer war uns vorher nicht bekannt, Eigentümer ist mit der Weitergabe einverstanden, **notarieller Kaufvertrag** kommt zustande | schriftliche Provisionsvereinbarung **vor** Objektnennung |
| Höhe | fester Betrag oder Prozentsatz vom Kaufpreis, gestaffelt nach Objektart (Vorschlag in einer internen Tabelle, nicht öffentlich) | marktüblich, Einzelvereinbarung |
| Fälligkeit | nach Kaufpreiszahlung | nach Kaufpreiszahlung |
| Kosten ohne Erfolg | 0 € | 0 € |

## Rechtliche Leitplanken (Prüfstand: allgemeine Rechtslage, **vor dem Start anwaltlich prüfen lassen**)
1. **Gewerberecht (§ 34c GewO):** Wer gewerbsmäßig Immobilien vermittelt oder Gelegenheiten nachweist, braucht eine Erlaubnis. Ein Tippgeber darf deshalb nur einen Kontakt nennen und nicht verhandeln. Wer regelmäßig Tipps gibt, kann trotzdem in die Erlaubnispflicht rutschen. Im Programmtext steht deshalb: „einmalige Hinweise, keine Vermittlungstätigkeit“.
2. **Datenschutz (DSGVO):** Daten eines Eigentümers dürfen nur mit dessen Einverständnis weitergegeben werden. Ins Formular kommt eine Bestätigung „Der Eigentümer ist mit der Kontaktaufnahme einverstanden“.
3. **Berufsrecht:** Steuerberater, Rechtsanwälte und Notare dürfen in der Regel keine Vermittlungsprovisionen annehmen. Hausverwalter haben Treuepflichten gegenüber ihren Eigentümern. Diese Gruppen schließt das Programm von Prämien aus und spricht sie nur als Informationspartner an.
4. **UWG:** Keine Werbung mit unbestimmten Prämien („bis zu …“), solange die Bedingungen nicht feststehen.
5. **Wettbewerb um denselben Eigentümer:** Es gilt die Prioritätsregel, nur der erste dokumentierte Tipp zählt.

## Steuern (Prüfstand: allgemeine Rechtslage, **vor dem Start mit Steuerberater klären**)
- Für die m² GmbH ist die Prämie Betriebsausgabe. Bei Unternehmern als Empfänger wird mit Rechnung bzw. Gutschrift abgerechnet, Umsatzsteuer beachten.
- Für Privatpersonen als Empfänger ist die Prämie in der Regel steuerpflichtig, typischerweise als sonstige Einkünfte. Darauf weist der Programmtext hin, beraten wird dazu nicht.
- Die Zahlungen werden dokumentiert: Name, Anschrift, Objekt, Betrag, Datum.

## Umsetzung (vorbereitet, startet erst nach Freigabe)
1. Seite `/tippgeber/` ohne Beträge mit Ablauf, Bedingungen, Formular-Hinweis und Kurzanfrage-Link. Wird nach anwaltlicher Prüfung gebaut.
2. Abschnitt „Für Makler“ auf derselben Seite mit Ankaufsprofil und Hinweis „Provision nach Vereinbarung“.
3. Interne Tabelle mit Prämienhöhen und Prioritätsliste. Sie liegt nicht im Repo.

**Offene Entscheidungen für Scar:** Prämienmodell (fest oder prozentual), Höhe, Ausschluss bestimmter Berufsgruppen, anwaltliche Prüfung beauftragen.

## Wirtschaftlichkeit des vorläufigen Modells (Scar, 05.12.2026)

| Kaufpreis | Prämie | Anteil am Kaufpreis |
|---|---|---|
| bis 250.000 € | 500 € | mind. 0,2 % |
| über 250.000 bis 500.000 € | 1.000 € | 0,2–0,4 % |
| über 500.000 bis 1 Mio. € | 2.000 € | 0,2–0,4 % |
| über 1 Mio. € | individuell | – |

**Einordnung:**
- **Für da Silva Invest wirtschaftlich unkritisch.** Die Prämie fällt nur bei einem Ankauf an und liegt unter 0,5 % des Kaufpreises. Eine Käuferprovision auf dem offenen Markt beträgt typischerweise ein Vielfaches davon. Dieser Vergleich ist allgemeine Marktkenntnis, keine eigene Erhebung.
- **Attraktivität:** Für Privatpersonen sind 500 bis 2.000 € ein spürbarer Anreiz. Für Profis mit vielen Kontakten wie Handwerker oder Verwalter ist die Prämie eher niedrig.
- **Schwäche:** Die Sprünge an den Grenzen sind hart: Bei 250.000 € gibt es 500 €, bei 250.001 € dagegen 1.000 €.

**Alternative (Empfehlung zur Prüfung):** 0,4 % vom notariellen Kaufpreis, mindestens 500 €, höchstens 4.000 €, über 1 Mio. € individuell.
- Rechenbeispiele: 200.000 € → 800 € · 400.000 € → 1.600 € · 800.000 € → 3.200 €
- Vorteile: linear und damit fair, ohne Sprünge, leicht zu kommunizieren („0,4 %“), wirtschaftlich in derselben Größenordnung.
- Nachteil: etwas höhere Prämien bei mittleren Kaufpreisen.

**Missbrauchsschutz:**
1. Es zählt nur ein Tipp über ein Objekt, das noch nicht bei uns bekannt ist. Maßgeblich ist der Zeitstempel im System.
2. Der Eigentümer bestätigt, dass er mit der Kontaktaufnahme einverstanden ist.
3. Ausgezahlt wird erst nach Kaufpreiszahlung.
4. Keine Prämie an den Verkäufer selbst, an seine Angehörigen, Mitarbeiter, Berufsgeheimnisträger oder Hausverwalter des Objekts.
5. Ein Tipp gilt 12 Monate.

**Automatische Erfassung:** Ein Tipp-Formular sendet an den bestehenden Make-Webhook mit dem Feld `anfrageTyp = tipp` plus Name und E-Mail des Tippgebers. Dazu kommt eine Zeile in der Lead-Excel mit Spalte „Tippgeber“. Make wird erst nach Freigabe angepasst.

## Entwurf Programmbedingungen (zur anwaltlichen Prüfung, NICHT veröffentlichen)
1. **Veranstalter:** m² GmbH, Herrenberger Str. 18, 71032 Böblingen, handelnd unter der Marke „da Silva Invest“.
2. **Teilnahme:** volljährige natürliche Personen und Unternehmen. Ausgeschlossen sind der Eigentümer und seine Angehörigen, Mitarbeiter der m² GmbH, Notare, Rechtsanwälte, Steuerberater sowie Verwalter des betreffenden Objekts.
3. **Tipp:** Hinweis auf eine Immobilie im Ankaufsgebiet, deren Eigentümer verkaufsbereit ist, mit Einverständnis des Eigentümers zur Kontaktaufnahme. Der Tippgeber übt **keine Vermittlungs- oder Nachweistätigkeit** im Sinne von § 34c GewO aus und führt keine Verhandlungen.
4. **Prämie:** [Modell nach Entscheidung], fällig 30 Tage nach vollständiger Kaufpreiszahlung aus einem notariellen Kaufvertrag mit der m² GmbH oder einer von ihr benannten Gesellschaft, der innerhalb von 12 Monaten nach dem Tipp geschlossen wird.
5. **Ausschluss:** kein Anspruch, wenn das Objekt bereits bekannt war, kein Kaufvertrag zustande kommt oder der Tipp ohne Einverständnis des Eigentümers erfolgte. Bei mehreren Tippgebern erhält nur der zeitlich erste eine Prämie.
6. **Steuern:** Die Prämie kann beim Empfänger steuerpflichtig sein. Unternehmer stellen eine Rechnung.
7. **Datenschutz:** Verarbeitung der Daten von Tippgeber und Eigentümer nur zur Bearbeitung des Tipps, Löschung nach Abschluss bzw. nach gesetzlichen Fristen.
8. **Kein Rechtsanspruch auf Ankauf:** Die m² GmbH entscheidet frei über einen Ankauf.

**Fragen an den Anwalt:**
- Ist die Abgrenzung zu § 34c GewO ausreichend?
- Ist eine Benennung der Holding oder anderer Gesellschaften nötig?
- Prüfung von Ziffer 4 (benannte Gesellschaft) und Ziffer 7.
- Muss die m² GmbH bei Privatpersonen etwas melden?
