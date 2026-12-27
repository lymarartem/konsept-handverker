// Norwegian (nb) is the text in the HTML; only English lives here.
(function () {
  'use strict';

  const en = {
    'skip': 'Skip to content',
    'lang.label': 'Language',
    'nav.menu': 'Menu',
    'nav.label': 'Main menu',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.quote': 'Get a quote',
    'nav.contact': 'Contact',
    'footer.concept': 'Concept — fictional brand, made by Artem Lymar',
    'stub': 'This page is a work in progress.',
    'home.title': 'Strøm & Stø – electrician in Oslo (concept)',
    'home.description': 'Concept website for Strøm & Stø, a fictional electrician in Oslo. Made for a portfolio.',
    'home.kicker': 'Electrician in Oslo',
    'home.heading': 'Steady power. Tidy work.',
    'home.lead': 'Installation, fault finding and electrical upgrades, at home and at work.',
    'home.call': 'Call [TELEFON]',
    'home.photo': '[FOTO]: placeholder for a picture of an electrician at work',
    'home.services.more': 'Read more',
    'home.services.installation': 'Electrical installations',
    'home.services.installationText': 'New installations, extensions and fuse box upgrades.',
    'home.services.installationLink': 'Read more about electrical installations',
    'home.services.faults': 'Fault finding',
    'home.services.faultsText': 'We find out why the fuse trips or the power goes out.',
    'home.services.faultsLink': 'Read more about fault finding',
    'home.services.charging': 'EV charging',
    'home.services.chargingText': 'A charger at home or at work, matched to your existing installation.',
    'home.services.chargingLink': 'Read more about EV charging',
    'home.services.smart': 'Smart home',
    'home.services.smartText': 'Lighting and heating control that is easy to use every day.',
    'home.services.smartLink': 'Read more about smart home',
    'home.steps.heading': 'How we work',
    'home.steps.visit': 'Site visit',
    'home.steps.visitText': 'We look at the installation and talk about what you need.',
    'home.steps.offer': 'Quote',
    'home.steps.offerText': 'You get a written description of the work before you decide.',
    'home.steps.job': 'The job',
    'home.steps.jobText': 'We do what we agreed on and clean up after ourselves.',
    'home.steps.docs': 'Documentation',
    'home.steps.docsText': 'You get documentation of the work that was done.',
    'home.area.heading': 'Where we work',
    'home.area.intro': 'Examples of districts in Oslo:',
    'home.area.map': 'Map (placeholder)',
    'home.area.mapLabel': 'Placeholder for a map of Oslo',
    'home.cta.heading': 'Need an electrician?',
    'home.cta.text': 'Tell us briefly what it is about.',
    'services.title': 'Services – Strøm & Stø (concept)',
    'services.description': 'Services from Strøm & Stø, a fictional electrician in Oslo. Concept page for a portfolio.',
    'services.heading': 'Services',
    'quote.title': 'Get a quote – Strøm & Stø (concept)',
    'quote.description': 'Request a quote from Strøm & Stø, a fictional electrician in Oslo. Concept page for a portfolio.',
    'quote.heading': 'Get a quote',
    'contact.title': 'Contact – Strøm & Stø (concept)',
    'contact.description': 'Contact page for Strøm & Stø, a fictional electrician in Oslo. Concept page for a portfolio.',
    'contact.heading': 'Contact'
  };

  const STORAGE_KEY = 'lang';
  const originals = new WeakMap();

  // Swaps one value (text or attribute), remembering the Norwegian original.
  function swap(element, name, key, lang) {
    let saved = originals.get(element);
    if (!saved) originals.set(element, (saved = {}));
    if (!(name in saved)) {
      saved[name] = name === 'text' ? element.textContent : element.getAttribute(name);
    }
    const value = lang === 'en' && key in en ? en[key] : saved[name];
    if (name === 'text') element.textContent = value;
    else element.setAttribute(name, value);
  }

  function applyLanguage(doc, lang) {
    const next = lang === 'en' ? 'en' : 'nb';
    doc.documentElement.lang = next;
    doc.querySelectorAll('[data-i18n]').forEach((el) => {
      swap(el, 'text', el.getAttribute('data-i18n'), next);
    });
    doc.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const [name, key] = el.getAttribute('data-i18n-attr').split(':');
      swap(el, name, key, next);
    });
    doc.querySelectorAll('[data-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === next));
    });
    return next;
  }

  function init(doc, win) {
    // Storage can throw when the browser blocks it; the switch must still work.
    let stored = null;
    try { stored = win.localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    if (stored === 'en') applyLanguage(doc, 'en');

    doc.querySelectorAll('[data-lang]').forEach((button) => {
      button.addEventListener('click', () => {
        const lang = applyLanguage(doc, button.getAttribute('data-lang'));
        try { win.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
      });
    });
    doc.querySelector('.lang').hidden = false;
  }

  if (typeof module !== 'undefined') module.exports = { en, applyLanguage, init };
  else init(document, window);
})();
