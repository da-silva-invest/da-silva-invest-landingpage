/**
 * Kaufpreisfaktor- und Bruttorendite-Rechner (Seite /rechner/).
 * Läuft vollständig im Browser. Eingaben werden weder übertragen noch gespeichert.
 *
 * Objektart: Umschalter (input[name="calcArt"]) im Formular, sonst data-objektart am Formular.
 * Vorauswahl per Link: /rechner/?objektart=Eigentumswohnung
 *
 * Formeln:
 *   Jahresnettokaltmiete = Monatsmiete × 12
 *   Kaufpreisfaktor      = Kaufpreis ÷ Jahresnettokaltmiete
 *   Bruttoanfangsrendite = Jahresnettokaltmiete ÷ Kaufpreis × 100
 *
 * Messung (Vercel Web Analytics, cookie-frei): „rechner_ergebnis“ beim ersten plausiblen Ergebnis,
 * „rechner_cta“ beim Klick auf die Ersteinschätzung. Gesendet werden nur Seite und Objektart, nie Zahlen.
 */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('factorCalc');
  if (!form) return;

  const ARTEN = {
    Mehrfamilienhaus: { objekt: 'Ihr Haus', miete: 'Nettokaltmiete pro Monat, alle Einheiten (€)', mieteBsp: 'z. B. 4.500', preisBsp: 'z. B. 1.200.000' },
    Eigentumswohnung: { objekt: 'Ihre Wohnung', miete: 'Nettokaltmiete der Wohnung pro Monat (€)', mieteBsp: 'z. B. 750', preisBsp: 'z. B. 220.000' },
  };

  const mieteInput = document.getElementById('calcMiete');
  const preisInput = document.getElementById('calcPreis');
  const mieteLabel = form.querySelector('label[for="calcMiete"]');
  const result = document.getElementById('calcResult');
  const schalter = [...form.querySelectorAll('input[name="calcArt"]')];
  const festeCtas = [...document.querySelectorAll('[data-rechner-cta]')];

  const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const dec1 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const dec2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Deutsches Zahlenformat: Punkte sind Tausendertrenner, Komma ist Dezimaltrenner.
  // "1.200.000" -> 1200000, "4.500,50" -> 4500.5, "4500" -> 4500
  const read = (input) => {
    const raw = String(input.value).replace(/[\s€]/g, '').replace(/\./g, '').replace(',', '.');
    if (!/^\d+(\.\d+)?$/.test(raw)) return null;
    const value = parseFloat(raw);
    return value > 0 ? value : null;
  };

  // Herkunft für die Lead-Attribution (?quelle=): auf /rechner/ „rechner“, sonst „<seite>-rechner“.
  // Die eingegebenen Zahlen werden bewusst nicht übergeben (nichts verlässt den Browser).
  const seite = window.location.pathname.replace(/\/index\.html$/, '').replace(/^\/|\/$/g, '') || 'start';
  const quelle = seite === 'rechner' ? 'rechner' : seite + '-rechner';
  const ctaHref = (art) => '/?quelle=' + encodeURIComponent(quelle) + '&objektart=' + encodeURIComponent(art) + '#formular';

  const gesendet = new Set();
  const track = (name, art) => {
    if (gesendet.has(name) || typeof window.va !== 'function') return;
    gesendet.add(name);
    try { window.va('event', { name, data: { seite: quelle, objektart: art } }); } catch (e) { /* Messung darf den Rechner nie stören */ }
  };

  const gewaehlt = () => {
    const aktiv = schalter.find((r) => r.checked);
    const art = aktiv ? aktiv.value : form.dataset.objektart;
    return ARTEN[art] ? art : 'Mehrfamilienhaus';
  };

  const render = () => {
    const art = gewaehlt();
    const miete = read(mieteInput);
    const preis = read(preisInput);

    if (!miete || !preis) {
      result.innerHTML = '<p class="calc__empty">Geben Sie Miete und Preis ein, um das Ergebnis zu sehen.</p>';
      return;
    }

    const jahresmiete = miete * 12;
    const faktor = preis / jahresmiete;
    const rendite = (jahresmiete / preis) * 100;

    // Unplausible Kombination (z. B. Jahres- statt Monatsmiete eingegeben) nicht als Ergebnis darstellen
    if (faktor < 3 || faktor > 80) {
      result.innerHTML = '<p class="calc__empty">Das Verhältnis von Miete und Preis wirkt ungewöhnlich ' +
        '(Faktor ' + dec1.format(faktor) + '). Bitte prüfen Sie, ob Sie die <strong>monatliche</strong> ' +
        'Nettokaltmiete und den Gesamtpreis eingegeben haben.</p>';
      return;
    }

    result.innerHTML =
      '<dl class="calc__grid">' +
        '<div class="calc__main"><dt>Kaufpreisfaktor</dt><dd>' + dec1.format(faktor) + '-fach</dd></div>' +
        '<div><dt>Brutto&shy;anfangs&shy;rendite</dt><dd>' + dec2.format(rendite) + '&nbsp;%</dd></div>' +
        '<div><dt>Jahresnetto&shy;kaltmiete</dt><dd>' + euro.format(jahresmiete) + '</dd></div>' +
      '</dl>' +
      '<p class="calc__note">Der Faktor allein sagt noch nichts über einen angemessenen Preis aus. ' +
      'Lage, Zustand und Mietpotenzial entscheiden. Wie wir ' + ARTEN[art].objekt + ' einschätzen, sagen wir Ihnen persönlich.</p>' +
      '<p class="calc__cta"><a class="btn btn--primary" href="' + ctaHref(art) + '">Kostenlose Ersteinschätzung anfragen</a></p>';
    track('rechner_ergebnis', art);
  };

  const setArt = () => {
    const art = gewaehlt();
    form.dataset.objektart = art;
    form.dataset.objekt = ARTEN[art].objekt;
    if (schalter.length) {
      if (mieteLabel) mieteLabel.textContent = ARTEN[art].miete;
      mieteInput.placeholder = ARTEN[art].mieteBsp;
      preisInput.placeholder = ARTEN[art].preisBsp;
    }
    festeCtas.forEach((a) => { a.href = ctaHref(art); });
    render();
  };

  // Vorauswahl aus dem Link (?objektart=Eigentumswohnung)
  const param = new URLSearchParams(window.location.search).get('objektart');
  const vorwahl = schalter.find((r) => r.value === param);
  if (vorwahl) vorwahl.checked = true;

  schalter.forEach((r) => r.addEventListener('change', setArt));
  mieteInput.addEventListener('input', render);
  preisInput.addEventListener('input', render);
  form.addEventListener('submit', (event) => event.preventDefault());

  // Klick auf eine Ersteinschätzung (Ergebnis-Button oder fester Button unter dem Rechner)
  document.addEventListener('click', (event) => {
    const link = event.target.closest('.calc__cta a, [data-rechner-cta]');
    if (link) track('rechner_cta', gewaehlt());
  });

  setArt();
});
