/**
 * Kaufpreisfaktor- und Bruttorendite-Rechner (Ratgeber Mehrfamilienhaus, vermietete Eigentumswohnung, Stuttgart).
 * Objektart und Wortlaut kommen aus data-objektart und data-objekt am Formular (Standard: Mehrfamilienhaus, "Ihr Haus").
 * Läuft vollständig im Browser. Es werden keine Daten übertragen oder gespeichert.
 *
 * Formeln:
 *   Jahresnettokaltmiete = Monatsmiete × 12
 *   Kaufpreisfaktor      = Kaufpreis ÷ Jahresnettokaltmiete
 *   Bruttoanfangsrendite = Jahresnettokaltmiete ÷ Kaufpreis × 100
 */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('factorCalc');
  if (!form) return;

  const objektart = form.dataset.objektart || 'Mehrfamilienhaus';
  const objekt = form.dataset.objekt || 'Ihr Haus';

  const mieteInput = document.getElementById('calcMiete');
  const preisInput = document.getElementById('calcPreis');
  const result = document.getElementById('calcResult');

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

  // Weiter zum Formular: Herkunft für die Lead-Attribution (?quelle=) und Objektart vorauswählen.
  // Die eingegebenen Zahlen werden bewusst nicht übergeben (nichts verlässt den Browser).
  const seite = window.location.pathname.replace(/^\/|\/$/g, '').replace(/\/index\.html$/, '') || 'start';
  const ctaHref = '/?quelle=' + encodeURIComponent(seite + '-rechner') + '&objektart=' + encodeURIComponent(objektart) + '#formular';

  const render = () => {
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
        '<div><dt>Jahresnettokaltmiete</dt><dd>' + euro.format(jahresmiete) + '</dd></div>' +
        '<div><dt>Kaufpreisfaktor</dt><dd>' + dec1.format(faktor) + '-fach</dd></div>' +
        '<div><dt>Bruttoanfangsrendite</dt><dd>' + dec2.format(rendite) + '&nbsp;%</dd></div>' +
      '</dl>' +
      '<p class="calc__note">Der Faktor allein sagt noch nichts über einen angemessenen Preis aus. ' +
      'Lage, Zustand und Mietpotenzial entscheiden. Wie wir ' + objekt + ' einschätzen, sagen wir Ihnen persönlich.</p>' +
      '<p class="calc__cta"><a class="btn btn--primary" href="' + ctaHref + '">Kostenlose Ersteinschätzung anfragen</a></p>';
  };

  form.addEventListener('input', render);
  form.addEventListener('submit', (event) => event.preventDefault());
});
