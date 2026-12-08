document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const navLinks = nav.querySelectorAll('a');
  const yearEl = document.getElementById('year');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  // Footer year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header background on scroll
  const toggleHeaderStyle = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  toggleHeaderStyle();
  window.addEventListener('scroll', toggleHeaderStyle, { passive: true });

  // Mobile nav toggle
  const closeNav = () => {
    nav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Menü öffnen');
    document.body.classList.remove('nav-open');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
    document.body.classList.toggle('nav-open', isOpen);
  });

  navLinks.forEach((link) => link.addEventListener('click', closeNav));

  // Menü mit Escape schließen
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeNav();
      navToggle.focus();
    }
  });

  // Scroll reveal animation
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => {
    if (!el.classList.contains('is-visible')) observer.observe(el);
  });

  // Mobile Sticky-CTA: erscheint nach dem Hero, verschwindet beim Formular
  const stickyCta = document.getElementById('stickyCta');
  const heroEl = document.querySelector('.hero');
  const formSectionEl = document.getElementById('formular');
  if (stickyCta && heroEl && formSectionEl) {
    const visibility = { hero: true, form: false };
    const stickyLink = stickyCta.querySelector('a');
    const updateSticky = () => {
      const show = !visibility.hero && !visibility.form;
      stickyCta.classList.toggle('is-visible', show);
      stickyCta.setAttribute('aria-hidden', String(!show));
      stickyLink.tabIndex = show ? 0 : -1;
    };
    const stickyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === heroEl) visibility.hero = entry.isIntersecting;
        if (entry.target === formSectionEl) visibility.form = entry.isIntersecting;
      });
      updateSticky();
    });
    stickyObserver.observe(heroEl);
    stickyObserver.observe(formSectionEl);
  }

  // ---------- Mehrstufiges Formular ----------
  const form = document.getElementById('salesForm');
  if (!form) return;

  const formCard = form.closest('.form-card');
  const progressWrap = formCard.querySelector('.form-progress');
  const progressFill = document.getElementById('progressFill');
  const stepCurrentEl = document.getElementById('stepCurrent');
  const stepTotalEl = document.getElementById('stepTotal');
  const btnBack = document.getElementById('btnBack');
  const btnNext = document.getElementById('btnNext');
  const btnSubmit = document.getElementById('btnSubmit');
  const formSuccess = document.getElementById('formSuccess');
  const submitError = document.getElementById('submitError');
  const submitButtonDefaultText = btnSubmit.textContent;

  // ---------- Funnel-Messung (Vercel Web Analytics, cookie-frei) ----------
  // Sendet nur Ereignisname, Schrittnummer und Schrittname. Keine Formularinhalte,
  // keine personenbezogenen Daten. Jedes Ereignis feuert höchstens einmal pro Seitenaufruf
  // (Schritte: einmal je Schritt).
  const EVENT_START = 'form_start';
  const EVENT_SCHRITT = 'schritt_abgeschlossen';
  const EVENT_ERFOLG = 'submit_erfolg';
  const EVENT_FEHLER = 'submit_fehler';
  const gesendeteEvents = new Set();
  const trackEvent = (key, name, data) => {
    if (gesendeteEvents.has(key)) return;
    gesendeteEvents.add(key);
    if (typeof window.va === 'function') {
      try { window.va('event', data ? { name, data } : { name }); } catch (e) { /* Messung darf das Formular nie stören */ }
    }
  };

  const WEBHOOK_URL = 'https://hook.eu1.make.com/3c9vhgwecv73j2lwcxktckfsmodibwrt';

  const steps = Array.from(form.querySelectorAll('.form-step'));
  const totalSteps = steps.length;
  let currentStep = 1;

  stepTotalEl.textContent = totalSteps;

  const einheitenField = form.querySelector('[data-field="einheiten"]');
  const einheitenInput = document.getElementById('einheiten');
  const kaltmieteField = form.querySelector('[data-field="kaltmiete"]');
  const kaltmieteInput = document.getElementById('kaltmiete');

  const nutzungOptions = {
    frei: form.querySelector('[data-nutzung-option="frei"]'),
    teilvermietet: form.querySelector('[data-nutzung-option="teilvermietet"]'),
    vollstaendigVermietet: form.querySelector('[data-nutzung-option="vollstaendig-vermietet"]'),
    vermietet: form.querySelector('[data-nutzung-option="vermietet"]'),
    leerstehend: form.querySelector('[data-nutzung-option="leerstehend"]'),
  };

  // Telefon ist nur Pflicht, wenn "Telefon" als Kontaktart gewählt ist
  const telefonInput = document.getElementById('telefon');
  const telefonMarker = document.getElementById('telefonMarker');
  const syncTelefonRequired = () => {
    const kontaktart = form.querySelector('input[name="kontaktart"]:checked');
    const required = Boolean(kontaktart && kontaktart.value === 'Telefon');
    telefonInput.required = required;
    telefonMarker.textContent = required ? '*' : '(optional)';
    telefonMarker.classList.toggle('optional', !required);
    if (!required) setError('telefon', '');
  };
  form.querySelectorAll('input[name="kontaktart"]').forEach((radio) => {
    radio.addEventListener('change', syncTelefonRequired);
  });

  // Ausgewählte Auswahlkarten optisch hervorheben
  form.querySelectorAll('.choice-card input').forEach((input) => {
    input.addEventListener('change', () => {
      form.querySelectorAll(`input[name="${input.name}"]`).forEach((sibling) => {
        sibling.closest('.choice-card').classList.toggle('is-selected', sibling.checked);
      });
    });
  });

  // Objektart steuert Anzahl Wohneinheiten & die verfügbaren Nutzungsoptionen
  const syncObjektartDependencies = () => {
    const selected = form.querySelector('input[name="objektart"]:checked');
    const isMFH = Boolean(selected && selected.value === 'Mehrfamilienhaus');
    const isEigentumswohnung = Boolean(selected && selected.value === 'Eigentumswohnung');

    einheitenField.classList.toggle('is-hidden', !isMFH);
    einheitenInput.required = isMFH;
    if (!isMFH) einheitenInput.value = '';

    nutzungOptions.frei.classList.toggle('is-hidden', isEigentumswohnung);
    nutzungOptions.vollstaendigVermietet.classList.toggle('is-hidden', isEigentumswohnung);
    nutzungOptions.teilvermietet.classList.toggle('is-hidden', !isMFH);
    nutzungOptions.vermietet.classList.toggle('is-hidden', !isEigentumswohnung);
    nutzungOptions.leerstehend.classList.toggle('is-hidden', !isEigentumswohnung);

    // Falls die gewählte Nutzung durch den Objektart-Wechsel nicht mehr verfügbar ist, zurücksetzen
    const checkedNutzung = form.querySelector('input[name="nutzung"]:checked');
    if (checkedNutzung && checkedNutzung.closest('.choice-card').classList.contains('is-hidden')) {
      checkedNutzung.checked = false;
      checkedNutzung.closest('.choice-card').classList.remove('is-selected');
    }
    syncKaltmieteVisibility();
  };

  // Nutzung steuert monatliche Kaltmiete
  const syncKaltmieteVisibility = () => {
    const selected = form.querySelector('input[name="nutzung"]:checked');
    const isVermietet = Boolean(
      selected
      && (selected.value === 'teilweise vermietet' || selected.value === 'vollständig vermietet' || selected.value === 'vermietet')
    );
    kaltmieteField.classList.toggle('is-hidden', !isVermietet);
    kaltmieteInput.required = isVermietet;
    if (!isVermietet) kaltmieteInput.value = '';
  };

  form.querySelectorAll('input[name="objektart"]').forEach((radio) => {
    radio.addEventListener('change', syncObjektartDependencies);
  });
  form.querySelectorAll('input[name="nutzung"]').forEach((radio) => {
    radio.addEventListener('change', syncKaltmieteVisibility);
  });

  syncObjektartDependencies();
  syncKaltmieteVisibility();

  // ---------- Validierung ----------
  const setError = (name, message) => {
    const container = form.querySelector(`[data-group="${name}"]`);
    const errorEl = form.querySelector(`[data-error-for="${name}"]`);
    if (errorEl) errorEl.textContent = message || '';
    if (container) {
      container.classList.toggle('has-error', Boolean(message));
      container.querySelectorAll('input, textarea').forEach((input) => {
        if (message) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      });
    }
  };

  const clearStepErrors = (stepEl) => {
    stepEl.querySelectorAll('[data-error-for]').forEach((el) => { el.textContent = ''; });
    stepEl.querySelectorAll('[data-group]').forEach((el) => el.classList.remove('has-error'));
    stepEl.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  };

  const isFilled = (input) => Boolean(input.value && input.value.trim());
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ---------- Datei-Upload (optional) ----------
  const dateienInput = document.getElementById('dokumente');
  const MAX_DATEIEN = 3;
  // Die Dateien gehen Base64-kodiert (ca. +33 %) im JSON an den Make-Webhook. Make nimmt höchstens
  // 5 MB (5.242.880 Byte) pro Aufruf an. 3,5 MB Dateien ergeben rund 4,7 MB Anfrage, mit Reserve für die Formularfelder.
  const MAX_GESAMT_GROESSE = 3.5 * 1024 * 1024;

  const validateDateien = () => {
    const dateien = dateienInput.files;
    if (!dateien || dateien.length === 0) return '';

    if (dateien.length > MAX_DATEIEN) {
      return `Bitte laden Sie maximal ${MAX_DATEIEN} Dateien hoch.`;
    }

    let gesamtGroesse = 0;
    for (const datei of dateien) {
      gesamtGroesse += datei.size;
    }

    if (gesamtGroesse > MAX_GESAMT_GROESSE) {
      return 'Die Dateien sind zusammen zu groß (maximal 3,5 MB). Größere Unterlagen schicken Sie uns bitte per E-Mail an info@da-silva-invest.de.';
    }

    return '';
  };

  const dateiZuBase64 = (datei) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      // reader.result hat die Form "data:<mime>;base64,<daten>" – wir trennen den Präfix ab
      const base64 = String(reader.result).split(',')[1] || '';
      // Schlüsselnamen "fileName" und "data" entsprechen exakt dem Anhang-Format,
      // das der Make.com E-Mail-Baustein für Datei-Anhänge erwartet.
      resolve({ fileName: datei.name, data: base64, size: datei.size });
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(datei);
  });

  syncTelefonRequired();

  // ---------- Eindeutige Anfragen-ID ----------
  const generateAnfrageId = () => {
    const heute = new Date();
    const datum = [
      heute.getFullYear(),
      String(heute.getMonth() + 1).padStart(2, '0'),
      String(heute.getDate()).padStart(2, '0'),
    ].join('');
    const zeichen = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // ohne verwechselbare Zeichen (0/O, 1/I)
    let zufall = '';
    for (let i = 0; i < 6; i += 1) {
      zufall += zeichen.charAt(Math.floor(Math.random() * zeichen.length));
    }
    return `DSI-${datum}-${zufall}`;
  };

  const anfrageId = generateAnfrageId();

  const validators = {
    1: () => {
      const ok = Boolean(form.querySelector('input[name="objektart"]:checked'));
      if (!ok) setError('objektart', 'Bitte wählen Sie eine Objektart aus.');
      return ok;
    },
    2: () => {
      let valid = true;
      const plz = document.getElementById('plz');
      const ort = document.getElementById('ort');
      if (!isFilled(plz)) {
        setError('plz', 'Bitte geben Sie eine Postleitzahl ein.');
        valid = false;
      } else if (!/^\d{4,5}$/.test(plz.value.trim())) {
        setError('plz', 'Bitte geben Sie eine gültige Postleitzahl ein.');
        valid = false;
      }
      if (!isFilled(ort)) {
        setError('ort', 'Bitte geben Sie einen Ort ein.');
        valid = false;
      }
      return valid;
    },
    3: () => {
      let valid = true;
      const wohnflaeche = document.getElementById('wohnflaeche');
      if (!isFilled(wohnflaeche) || Number(wohnflaeche.value) <= 0) {
        setError('wohnflaeche', 'Bitte geben Sie die Wohnfläche an.');
        valid = false;
      }
      if (einheitenInput.required && (!isFilled(einheitenInput) || Number(einheitenInput.value) <= 0)) {
        setError('einheiten', 'Bitte geben Sie die Anzahl der Wohneinheiten an.');
        valid = false;
      }
      const baujahr = document.getElementById('baujahr');
      const baujahrWert = Number(baujahr.value);
      if (isFilled(baujahr) && (baujahrWert < 1800 || baujahrWert > new Date().getFullYear() + 3)) {
        setError('baujahr', 'Bitte geben Sie ein gültiges Baujahr an, z. B. 1975.');
        valid = false;
      }
      return valid;
    },
    4: () => {
      let valid = true;
      if (!form.querySelector('input[name="nutzung"]:checked')) {
        setError('nutzung', 'Bitte wählen Sie die aktuelle Nutzung aus.');
        valid = false;
      }
      if (kaltmieteInput.required && (!isFilled(kaltmieteInput) || Number(kaltmieteInput.value) < 0)) {
        setError('kaltmiete', 'Bitte geben Sie die monatliche Kaltmiete an.');
        valid = false;
      }
      if (!form.querySelector('input[name="zustand"]:checked')) {
        setError('zustand', 'Bitte wählen Sie den Zustand aus.');
        valid = false;
      }
      return valid;
    },
    5: () => {
      const ok = Boolean(form.querySelector('input[name="zeitrahmen"]:checked'));
      if (!ok) setError('zeitrahmen', 'Bitte wählen Sie einen gewünschten Zeitrahmen aus.');
      return ok;
    },
    6: () => {
      let valid = true;
      const vorname = document.getElementById('vorname');
      const nachname = document.getElementById('nachname');
      const email = document.getElementById('email');
      const telefon = document.getElementById('telefon');
      const datenschutz = document.getElementById('datenschutz');

      if (!isFilled(vorname)) { setError('vorname', 'Bitte geben Sie Ihren Vornamen ein.'); valid = false; }
      if (!isFilled(nachname)) { setError('nachname', 'Bitte geben Sie Ihren Nachnamen ein.'); valid = false; }

      if (!isFilled(email)) {
        setError('email', 'Bitte geben Sie Ihre E-Mail-Adresse ein.');
        valid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        setError('email', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
        valid = false;
      }

      if (!isFilled(telefon)) {
        if (telefon.required) {
          setError('telefon', 'Bitte geben Sie Ihre Telefonnummer ein, damit wir Sie anrufen können.');
          valid = false;
        }
      } else if (telefon.value.replace(/\D/g, '').length < 6) {
        setError('telefon', 'Bitte geben Sie eine gültige Telefonnummer ein.');
        valid = false;
      }

      if (!form.querySelector('input[name="kontaktart"]:checked')) {
        setError('kontaktart', 'Bitte wählen Sie eine bevorzugte Kontaktart aus.');
        valid = false;
      }

      if (!datenschutz.checked) {
        setError('datenschutz', 'Bitte stimmen Sie der Datenschutzerklärung zu.');
        valid = false;
      }

      const dateienFehler = validateDateien();
      if (dateienFehler) {
        setError('dokumente', dateienFehler);
        valid = false;
      }

      return valid;
    },
  };

  const focusFirstError = (stepEl) => {
    const target = stepEl.querySelector('.has-error input, .has-error textarea');
    if (target) target.focus();
  };

  const goToStep = (n, { scroll = true, focus = true } = {}) => {
    steps.forEach((stepEl) => {
      stepEl.classList.toggle('is-active', Number(stepEl.dataset.step) === n);
    });
    currentStep = n;
    stepCurrentEl.textContent = n;
    const stepNameEl = document.getElementById('stepName');
    if (stepNameEl) stepNameEl.textContent = steps[n - 1].dataset.name ? ` · ${steps[n - 1].dataset.name}` : '';
    progressFill.style.width = `${(n / totalSteps) * 100}%`;
    btnBack.hidden = n === 1;
    btnNext.hidden = n === totalSteps;
    btnSubmit.hidden = n !== totalSteps;
    if (scroll) formCard.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
    // Fokus auf die Überschrift des neuen Schritts (für Tastatur & Screenreader)
    if (focus) {
      const legend = steps[n - 1].querySelector('.form-step__title');
      if (legend) legend.focus({ preventScroll: true });
    }
  };

  // Schnellstart aus dem Hero: Objektart vorauswählen und zu Schritt 2 springen
  document.querySelectorAll('[data-preselect]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const radio = form.querySelector(`input[name="objektart"][value="${trigger.dataset.preselect}"]`);
      if (!radio) return;
      event.preventDefault();
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
      clearStepErrors(steps[0]);
      trackEvent('start', EVENT_START);
      trackEvent('schritt-1', EVENT_SCHRITT, { schritt: 1, name: steps[0].dataset.name || '' });
      goToStep(2);
    });
  });

  // Objektart aus dem Link vorauswählen (z. B. vom Rechner: ?objektart=Mehrfamilienhaus). Kein Sprung, kein Tracking.
  const objektartParam = new URLSearchParams(window.location.search).get('objektart');
  if (objektartParam) {
    const radio = [...form.querySelectorAll('input[name="objektart"]')].find((r) => r.value === objektartParam);
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  const validateCurrentStep = () => {
    const stepEl = steps[currentStep - 1];
    clearStepErrors(stepEl);
    const validator = validators[currentStep];
    const valid = validator ? validator() : true;
    if (!valid) focusFirstError(stepEl);
    return valid;
  };

  btnNext.addEventListener('click', () => {
    if (!validateCurrentStep()) return;
    trackEvent('schritt-' + currentStep, EVENT_SCHRITT, { schritt: currentStep, name: steps[currentStep - 1].dataset.name || '' });
    if (currentStep < totalSteps) goToStep(currentStep + 1);
  });

  btnBack.addEventListener('click', () => {
    if (currentStep > 1) goToStep(currentStep - 1);
  });

  // Enter-Taste blättert weiter statt das Formular direkt abzusenden
  form.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.target.tagName === 'TEXTAREA') return;
    event.preventDefault();
    if (currentStep < totalSteps) {
      btnNext.click();
    } else {
      btnSubmit.click();
    }
  });

  // ---------- Lead-Attribution (ohne Cookies, ohne Speicherung im Browser) ----------
  // Es wird nichts auf dem Gerät gespeichert (TDDDG). Erfasst wird nur, was beim Absenden ohnehin
  // vorliegt: die aktuelle Seite, die Domain der vorherigen Seite und Kampagnen-Parameter in der URL.
  // Interne Links von Ratgebern zum Formular tragen den Parameter ?quelle=<seite>.
  const herkunft = (daten) => {
    const params = new URLSearchParams(window.location.search);
    let referrer = 'direkt';
    try {
      if (document.referrer) {
        const host = new URL(document.referrer).hostname.replace(/^www\./, '');
        referrer = host === window.location.hostname.replace(/^www\./, '') ? 'intern' : host;
      }
    } catch (e) { referrer = 'unbekannt'; }
    const namen = `${daten.vorname || ''} ${daten.nachname || ''} ${daten.freitext || ''}`.toLowerCase();
    return {
      herkunftSeite: params.get('quelle') || window.location.pathname,
      herkunftReferrer: referrer,
      utmSource: params.get('utm_source') || '',
      utmMedium: params.get('utm_medium') || '',
      utmCampaign: params.get('utm_campaign') || '',
      // Testanfragen (z. B. „TEST bitte löschen“) für die Auswertung markieren
      anfrageTyp: /\btest\b/.test(namen) ? 'test' : 'echt',
    };
  };

  // Formularstart: erste Interaktion mit dem Formular
  const trackStart = () => trackEvent('start', EVENT_START);
  form.addEventListener('focusin', trackStart);
  form.addEventListener('change', trackStart);

  const getFormPayload = async () => {
    const payload = Object.fromEntries(new FormData(form).entries());
    payload.datenschutz = document.getElementById('datenschutz').checked;
    payload.anfrageId = anfrageId;
    Object.assign(payload, herkunft(payload));

    // Der Datei-Input landet als File-Objekt(e) in der FormData – die ersetzen
    // wir durch die Base64-kodierten Dateien (Name, Typ, Größe, Inhalt).
    delete payload.dokumente;
    const dateien = dateienInput.files;
    if (dateien && dateien.length > 0) {
      payload.dateien = await Promise.all(Array.from(dateien).map(dateiZuBase64));
    } else {
      payload.dateien = [];
    }

    return payload;
  };

  const showSubmitError = (message) => {
    submitError.textContent = message;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateCurrentStep()) return;

    submitError.textContent = '';
    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Wird gesendet …';

    getFormPayload()
      .then((payload) => fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }))
      .then((response) => {
        if (!response.ok) throw new Error('Webhook-Fehler');

        trackEvent('erfolg', EVENT_ERFOLG);

        document.getElementById('successAnfrageId').textContent = anfrageId;
        form.hidden = true;
        progressWrap.hidden = true;
        formSuccess.hidden = false;
        formSuccess.focus({ preventScroll: true });
        formSuccess.scrollIntoView({ behavior: scrollBehavior, block: 'start' });

        // Meta Pixel: Lead-Event nur, wenn Einwilligung erteilt wurde
        // (dann existiert window.fbq, von CCM19 nach Zustimmung geladen)
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'Lead');
        }
      })
      .catch(() => {
        trackEvent('fehler', EVENT_FEHLER);
        showSubmitError(
          'Ihre Anfrage konnte leider nicht übermittelt werden. Bitte überprüfen Sie Ihre Internetverbindung und versuchen Sie es erneut. Falls es weiterhin nicht klappt, schreiben Sie uns bitte an info@da-silva-invest.de.'
        );
      })
      .finally(() => {
        btnSubmit.disabled = false;
        btnSubmit.textContent = submitButtonDefaultText;
      });
  });

  goToStep(1, { scroll: false, focus: false });
});
