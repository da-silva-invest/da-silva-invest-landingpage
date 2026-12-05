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
