#!/usr/bin/env python3
"""
End-to-End-Test des Anfrageformulars (Desktop und Mobil) mit Playwright.

SICHERHEIT: Es wird NIE eine echte Anfrage an Make.com gesendet.
Alle Aufrufe an hook.eu1.make.com werden im Browser abgefangen und lokal
mit HTTP 200 beantwortet. Alle übrigen externen Anfragen (Cookie-Banner,
Analytics, Meta) werden blockiert (Standard: alles Fremde abbrechen).
Die Regel gilt für den gesamten Browser-Kontext, also auch für Popups.

Aufruf (aus dem Repository-Wurzelverzeichnis):
    python3 tests/form_e2e.py
Voraussetzung: Python-Paket "playwright" und ein installierter Browser
(Chromium von Playwright oder Google Chrome).
"""
import functools
import http.server
import json
import os
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright, expect

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEST_MARKER = "TEST-AUTOMATISIERT-BITTE-IGNORIEREN"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, f"http://127.0.0.1:{httpd.server_address[1]}"


def launch(p):
    try:
        return p.chromium.launch()
    except Exception:
        return p.chromium.launch(executable_path=CHROME, headless=True)


def run_flow(browser, base, mobile):
    captured = []
    ctx = browser.new_context(
        viewport={"width": 390, "height": 844} if mobile else {"width": 1280, "height": 900},
        is_mobile=mobile, has_touch=mobile,
    )
    page = ctx.new_page()

    def handle(route):
        url = route.request.url
        if "hook.eu1.make.com" in url:
            captured.append(json.loads(route.request.post_data or "{}"))
            return route.fulfill(status=200, body="Accepted")
        if url.startswith(base):
            return route.continue_()
        return route.abort()  # alle anderen externen Anfragen blockieren

    ctx.route("**/*", handle)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))

    page.goto(base + "/index.html?quelle=testseite&utm_source=testquelle")

    # 30-Sekunden-Kontaktweg: vorausgefüllte Kurzanfrage per E-Mail ist im Hero sichtbar
    quick = page.locator(".quickstart__quick a")
    expect(quick).to_be_visible()
    assert quick.get_attribute("href").startswith("mailto:info@da-silva-invest.de?subject=Kurzanfrage"), "Kurzanfrage-Link fehlerhaft"

    # Schnellstart im Hero: Mehrfamilienhaus vorauswählen
    page.click('.quickstart__option[data-preselect="Mehrfamilienhaus"]')
    expect(page.locator('input[name="objektart"][value="Mehrfamilienhaus"]')).to_be_checked()

    nxt = page.locator("#btnNext")

    # Validierung: Weiter ohne PLZ muss Fehler zeigen
    nxt.click()
    nxt.click()
    expect(page.locator("#error-plz")).not_to_be_empty()
    page.fill("#plz", "71032")
    page.fill("#ort", "Böblingen")
    nxt.click()

    page.fill("#wohnflaeche", "420")
    page.fill("#einheiten", "6")
    page.fill("#baujahr", "1972")
    nxt.click()

    page.locator('label:has(input[name="nutzung"][value="vollständig vermietet"])').click()
    expect(page.locator("#kaltmiete")).to_be_visible()
    page.fill("#kaltmiete", "4500")
    page.locator('label:has(input[name="zustand"][value="renovierungsbedürftig"])').click()
    page.fill("#freitext", TEST_MARKER)
    nxt.click()

    page.locator('label:has(input[name="zeitrahmen"][value="zunächst unverbindlich informieren"])').click()
    nxt.click()

    page.fill("#vorname", "Test")
    page.fill("#nachname", TEST_MARKER)
    page.fill("#email", "test@example.invalid")
    page.fill("#telefon", "0000 000000")
    page.locator('label:has(input[name="kontaktart"][value="E-Mail"])').click()
    page.check("#datenschutz")

    assert not captured, "Vor dem Absenden darf nichts gesendet werden"
    page.click("#btnSubmit")
    expect(page.locator("#formSuccess")).to_be_visible(timeout=10000)

    assert len(captured) == 1, f"Erwartet genau 1 abgefangene Anfrage, erhalten: {len(captured)}"
    payload = captured[0]
    for key, value in {
        "objektart": "Mehrfamilienhaus", "plz": "71032", "einheiten": "6",
        "nutzung": "vollständig vermietet", "kaltmiete": "4500",
        "nachname": TEST_MARKER, "datenschutz": True,
    }.items():
        assert payload.get(key) == value, f"Payload-Feld {key}: {payload.get(key)!r} != {value!r}"
    assert payload.get("anfrageId"), "anfrageId fehlt"
    # Lead-Attribution ohne Cookies
    assert payload.get("herkunftSeite") == "testseite", f"herkunftSeite: {payload.get('herkunftSeite')!r}"
    assert payload.get("utmSource") == "testquelle", "utmSource fehlt"
    assert payload.get("herkunftReferrer") in ("direkt", "intern"), payload.get("herkunftReferrer")
    assert payload.get("anfrageTyp") == "test", "Testanfrage wird nicht als test markiert"
    assert payload.get("dateien") == [], "dateien sollte leer sein"
    assert not errors, f"JavaScript-Fehler: {errors}"
    ctx.close()
    return payload


def check_calculator(browser, base, objektart="Mehrfamilienhaus", query=""):
    """Rechner-Seite /rechner/: Ergebnis, Plausibilität, Umschalter, CTA mit Herkunft und Objektart, Messereignisse."""
    page = browser.new_page()
    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    page.goto(base + "/rechner/" + query)
    if not query:
        page.check(f'input[name="calcArt"][value="{objektart}"]', force=True)
    expect(page.locator(f'input[name="calcArt"][value="{objektart}"]')).to_be_checked()
    label = page.locator('label[for="calcMiete"]').inner_text()
    assert ("alle Einheiten" in label) == (objektart == "Mehrfamilienhaus"), f"Beschriftung passt nicht zu {objektart}: {label!r}"
    # Fester Button unter dem Rechner trägt Herkunft und Objektart, auch ohne Ergebnis
    fest = page.locator("[data-rechner-cta]").get_attribute("href")
    assert fest == f"/?quelle=rechner&objektart={objektart}#formular", f"Fester Rechner-CTA: {fest!r}"
    # 4.500 × 12 = 54.000; 1.200.000 / 54.000 = 22,2; 54.000 / 1.200.000 = 4,50 %
    for miete, preis in (("4500", "1200000"), ("4.500", "1.200.000"), ("4.500,00", "1.200.000 €")):
        page.fill("#calcMiete", miete)
        page.fill("#calcPreis", preis)
        text = page.locator("#calcResult").inner_text()
        for expected in ("54.000", "22,2", "4,50"):
            assert expected in text, f"Rechner ({miete}/{preis}): {expected} fehlt in {text!r}"
    wort = "Ihr Haus" if objektart == "Mehrfamilienhaus" else "Ihre Wohnung"
    assert f"Wie wir {wort} einschätzen" in page.locator("#calcResult").inner_text().replace("\n", " "), f"Rechner-Hinweis nennt nicht „{wort}“"
    cta = page.locator("#calcResult .calc__cta a")
    href = cta.get_attribute("href")
    assert href == f"/?quelle=rechner&objektart={objektart}#formular", f"Rechner-CTA: {href!r}"
    # Messereignisse (nur Name, Seite, Objektart; keine Zahlen)
    cta.click()
    page.wait_for_load_state()
    expect(page.locator(f'input[name="objektart"][value="{objektart}"]')).to_be_checked()
    page.go_back()
    page.wait_for_load_state()
    # Unplausible Eingabe (Jahres- statt Monatsmiete) wird nicht als Ergebnis gezeigt, auch ohne CTA
    page.fill("#calcMiete", "54000")
    page.fill("#calcPreis", "1200000")
    assert "ungewöhnlich" in page.locator("#calcResult").inner_text(), "Plausibilitätsprüfung greift nicht"
    assert page.locator("#calcResult .calc__cta").count() == 0, "CTA bei unplausibler Eingabe"
    page.close()


def check_calculator_events(browser, base):
    """Vercel-Ereignisse: rechner_ergebnis einmal beim ersten Ergebnis, rechner_cta beim Klick. Keine Zahlen im Ereignis."""
    page = browser.new_page()
    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    page.goto(base + "/rechner/")
    page.fill("#calcMiete", "4500")
    page.fill("#calcPreis", "1200000")
    page.fill("#calcPreis", "1300000")
    page.evaluate("document.querySelector('#calcResult .calc__cta a').addEventListener('click', e => e.preventDefault())")
    page.click("#calcResult .calc__cta a")
    events = page.evaluate("(window.vaq || []).filter(a => a[0] === 'event').map(a => a[1])")
    names = [e["name"] for e in events]
    assert names.count("rechner_ergebnis") == 1, f"rechner_ergebnis: {names}"
    assert names.count("rechner_cta") == 1, f"rechner_cta: {names}"
    for e in events:
        assert e.get("data") == {"seite": "rechner", "objektart": "Mehrfamilienhaus"}, f"Ereignisdaten: {e}"
    page.close()


def check_calculator_teaser(browser, base, path, ziel):
    """Ratgeber verweisen auf die Rechner-Seite statt eines eigenen Rechners (#rechner bleibt als Anker)."""
    page = browser.new_page()
    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    page.goto(base + path)
    assert page.locator("#factorCalc").count() == 0, f"{path}: eingebetteter Rechner sollte entfallen sein"
    assert page.locator("#rechner").count() == 1, f"{path}: Anker #rechner fehlt (alte Links zeigen darauf)"
    link = page.locator(".calc-teaser a")
    assert link.count() == 1, f"{path}: Verweis-Kasten zum Rechner fehlt"
    assert link.get_attribute("href") == ziel, f"{path}: Rechner-Link {link.get_attribute('href')!r} != {ziel!r}"
    page.close()


def check_guide_preselect(browser, base, path, objektart):
    """Die Formular-Links eines Ratgebers wählen die Objektart vor; der Rest des Formulars bleibt leer."""
    page = browser.new_page()
    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    page.goto(base + path)
    cta = page.locator('a.btn--primary[href*="#formular"]').last
    assert f"objektart={objektart}" in cta.get_attribute("href"), f"{path}: Link ohne objektart={objektart}"
    cta.click()
    page.wait_for_load_state()
    expect(page.locator(f'input[name="objektart"][value="{objektart}"]')).to_be_checked()
    assert page.locator('input[name="objektart"]:checked').count() == 1
    page.close()


def check_no_preselect(browser, base, path):
    """Gemischte Seiten (Böblingen, Stuttgart, Erbe, Sanierung) wählen nichts vor."""
    page = browser.new_page()
    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    page.goto(base + path)
    for href in page.locator('a[href*="#formular"]').evaluate_all("els => els.map(e => e.getAttribute('href'))"):
        assert "objektart=" not in href or "-rechner" in href, f"{path}: unerwartete Vorauswahl {href}"
    page.close()


def main():
    httpd, base = start_server()
    try:
        with sync_playwright() as p:
            browser = launch(p)
            for mobile in (False, True):
                run_flow(browser, base, mobile)
                print(f"✓ Formular-Test {'mobil' if mobile else 'desktop'} bestanden (Webhook abgefangen, nichts gesendet)")
            check_calculator(browser, base, "Mehrfamilienhaus")
            check_calculator(browser, base, "Eigentumswohnung")
            check_calculator(browser, base, "Eigentumswohnung", "?objektart=Eigentumswohnung")
            check_calculator_events(browser, base)
            print("✓ Rechner-Seite bestanden (beide Objektarten, Vorauswahl per Link, Messereignisse)")
            for path, ziel in (("/mehrfamilienhaus-verkaufen/", "/rechner/"),
                               ("/mehrfamilienhaus-verkaufen-boeblingen/", "/rechner/"),
                               ("/mehrfamilienhaus-verkaufen-reutlingen/", "/rechner/"),
                               ("/vermietete-eigentumswohnung-verkaufen/", "/rechner/?objektart=Eigentumswohnung"),
                               ("/immobilienankauf-stuttgart/", "/rechner/?objektart=Eigentumswohnung")):
                check_calculator_teaser(browser, base, path, ziel)
            print("✓ Ratgeber verweisen auf die Rechner-Seite")
            check_guide_preselect(browser, base, "/vermietete-eigentumswohnung-verkaufen/index.html", "Eigentumswohnung")
            check_guide_preselect(browser, base, "/mehrfamilienhaus-verkaufen/index.html", "Mehrfamilienhaus")
            check_guide_preselect(browser, base, "/mehrfamilienhaus-verkaufen-reutlingen/index.html", "Mehrfamilienhaus")
            for path in ("/mehrfamilienhaus-verkaufen-boeblingen/index.html", "/immobilienankauf-stuttgart/index.html",
                         "/geerbte-immobilie-verkaufen/index.html", "/sanierungsbeduerftige-immobilie-verkaufen/index.html"):
                check_no_preselect(browser, base, path)
            print("✓ Objektart-Vorauswahl aus Ratgebern bestanden")
            browser.close()
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    try:
        main()
    except AssertionError as e:
        print(f"✗ {e}")
        sys.exit(1)
