#!/usr/bin/env python3
"""
Bereitet ein Referenzfoto für die Website auf.

  python3 tools/bild-optimieren.py <foto.jpg> <id> [--verdecken x1,y1,x2,y2 ...]
  Beispiel: python3 tools/bild-optimieren.py ~/Downloads/IMG_1234.jpg reutlingen-mfh-6-we --verdecken 405,488,448,545

--verdecken: Rechtecke (Pixelkoordinaten im Originalfoto) werden stark verpixelt,
  z. B. Hausnummern, Klingelschilder, Briefkästen, Kfz-Kennzeichen, Personen.

Ergebnis in images/referenzen/:
  <id>-600.webp, <id>-1200.webp, <id>-1200.jpg   (Seitenverhältnis 3:2, mittig zugeschnitten)

- Dreht das Bild korrekt (EXIF-Ausrichtung) und entfernt danach ALLE Metadaten
  (EXIF, GPS-Standort, Kameradaten), weil nur die Pixel neu gespeichert werden.
- Prüft am Ende, dass die Ausgabedateien keine EXIF-Daten enthalten.
Danach in data/referenzen.json bei der Referenz "bild": "<id>" und einen beschreibenden
"bild_alt" eintragen und `node tools/referenzen.mjs` ausführen.
"""
import os
import sys

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "images", "referenzen")


def pixelate(im, box):
    region = im.crop(box)
    w, h = region.size
    small = region.resize((max(1, w // 12), max(1, h // 12)), Image.BILINEAR)
    im.paste(small.resize((w, h), Image.NEAREST), box)


def main(src, ref_id, boxes=()):
    os.makedirs(OUT, exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        for box in boxes:
            pixelate(im, box)
        im = ImageOps.fit(im, (1200, 800), Image.LANCZOS)  # 3:2, mittig
        clean = Image.new("RGB", im.size)
        clean.paste(im)  # nur Pixel übernehmen, keine Metadaten
        targets = [
            (clean, f"{ref_id}-1200.webp", "WEBP", {"quality": 78, "method": 6}),
            (clean, f"{ref_id}-1200.jpg", "JPEG", {"quality": 80, "optimize": True, "progressive": True}),
            (clean.resize((600, 400), Image.LANCZOS), f"{ref_id}-600.webp", "WEBP", {"quality": 78, "method": 6}),
        ]
        for img, name, fmt, opts in targets:
            path = os.path.join(OUT, name)
            img.save(path, fmt, **opts)
            with Image.open(path) as check:
                assert not check.getexif(), f"EXIF in {name} gefunden"
            print(f"✓ {name}  {os.path.getsize(path) // 1024} KB, ohne Metadaten")


if __name__ == "__main__":
    args = sys.argv[1:]
    if len(args) < 2:
        sys.exit(__doc__)
    boxes = []
    if "--verdecken" in args:
        i = args.index("--verdecken")
        boxes = [tuple(int(v) for v in b.split(",")) for b in args[i + 1:]]
        args = args[:i]
    main(args[0], args[1], boxes)
