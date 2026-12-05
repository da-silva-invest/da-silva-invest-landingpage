---
name: content-create
description: Erstellt eine neue hochwertige SEO-Seite (Ratgeber oder Landingpage) mit Recherche, Faktenprüfung und unabhängigem Review. Nutzen bei "neue Seite", "Ratgeber schreiben", "Landingpage für ...".
---
# /content-create <thema>

1. Prüfen, ob die Seite sinnvoll ist: Eintrag in `docs/growth/content-registry.csv` und `keyword-map.csv`. Gibt es schon eine Seite mit derselben Suchintention? Dann bestehende Seite erweitern statt neue anlegen.
2. Kurz recherchieren (max. 5 Suchen): Was bieten die besten Ergebnisse? Was fehlt dort? Daraus den eigenständigen Mehrwert festlegen.
3. Seite durch den Agenten `content-writer` erstellen lassen (Vorlage, Regeln und Pflichtangaben stehen dort).
4. Fehlende Unternehmensinformationen nicht erfinden, sondern gesammelt als Frage an Scar/Daniela notieren.
5. Review durch den Agenten `growth-reviewer`. Kritische Punkte beheben (max. 3 Korrekturrunden).
6. `node tools/seo-check.mjs` grün, Content-Register-Status auf „entwurf“ setzen.
7. Veröffentlichung nur nach ausdrücklicher Freigabe (Merge nach `main` = Livegang).
