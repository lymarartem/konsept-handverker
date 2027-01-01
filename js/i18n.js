// Not loaded by any page: English pages are static files in en/.
// The dictionary is what the tests compare those pages against.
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
    'home.title': 'Strøm & Stø – electrician in Oslo (concept)',
    'home.description': 'Concept website for Strøm & Stø, a fictional electrician in Oslo. Made for a portfolio.',
    'home.kicker': 'Electrician in Oslo',
    'home.heading': 'Steady power. Tidy work.',
    'home.lead': 'Installation, fault finding and electrical upgrades, at home and at work.',
    'home.call': 'Call [TELEFON]',
    'home.photo': 'Drawing of an open, tidy fuse box with cables to a lamp and a socket, a spirit level and a closed toolbox.',
    'home.services': 'Services',
    'home.services.install': 'Electrical installations',
    'home.services.install.text': 'New circuits, sockets, fuse boxes and lighting.',
    'home.services.fault': 'Fault finding',
    'home.services.fault.text': 'When a fuse trips or something does not work as it should.',
    'home.services.ev': 'EV charging',
    'home.services.ev.text': 'A charger at home or for your housing association.',
    'home.services.smart': 'Smart home',
    'home.services.smart.text': 'Simple, clear control of lighting and heating.',
    'home.steps': 'How we work',
    'home.steps.visit': 'Site visit',
    'home.steps.visit.text': 'We look at the site and talk about what you need.',
    'home.steps.offer': 'Quote',
    'home.steps.offer.text': 'You get a description of the work before anything starts.',
    'home.steps.job': 'The job',
    'home.steps.job.text': 'We do the work and clean up after ourselves.',
    'home.steps.docs': 'Documentation',
    'home.steps.docs.text': 'You get the paperwork for what has been done.',
    'home.area': 'Areas we cover',
    'home.area.text': 'Example areas in Oslo:',
    'home.area.map': 'Stylised map, not a real one: city blocks, streets, a tram line, a river, a fjord and parks, with a yellow lightning mark in the middle wired to five smaller points.',
    'home.cta': 'Need an electrician?',
    'home.cta.text': 'Describe the job and ask for a quote.',
    'services.title':'Services – Strøm & Stø (concept)',
    'services.description': 'Services from Strøm & Stø, a fictional electrician in Oslo. Concept page for a portfolio.',
    'services.heading': 'Services',
    'services.lead': 'Electrical work in Oslo, from a new socket to charging your electric car.',
    'services.price': 'Price after a site visit',
    'services.circuits.text': 'When you need power in more places, or a separate circuit for new equipment.',
    'services.circuits.1': 'Assessment of your current installation',
    'services.circuits.2': 'New circuit and wiring',
    'services.circuits.3': 'Fitting of sockets',
    'services.board.text': 'For fuse boxes that are old, full or hard to read.',
    'services.board.1': 'Review of the fuse box',
    'services.board.2': 'Replacement of fuses and breakers',
    'services.board.3': 'Labelling of the circuits',
    'services.renovation.text': 'Power and light planned before the walls are closed.',
    'services.renovation.1': 'Plan for outlets and switches',
    'services.renovation.2': 'Cable installation',
    'services.renovation.3': 'Fitting once the surfaces are ready',
    'services.fault.photo': 'Drawing of a large multimeter with a yellow lightning bolt in its round screen and its probes in an open socket.',
    'services.fault.text': 'When a fuse trips, the lights flicker or a socket is dead.',
    'services.fault.1': 'A talk about what is happening',
    'services.fault.2': 'Measuring and checking the circuit',
    'services.fault.3': 'An explanation of the fault and a proposed fix',
    'services.repair.text': 'Broken or worn parts are replaced.',
    'services.repair.1': 'Replacing sockets and switches',
    'services.repair.2': 'Repair of damaged wiring',
    'services.repair.3': 'Testing after the work',
    'services.charger.photo': 'Drawing of a car beside a house wall, connected to a charging box by a yellow cable.',
    'services.charger.text': 'Charging at your own space, on a circuit sized for it.',
    'services.charger.1': 'Assessment of the fuse box',
    'services.charger.2': 'A separate circuit for the charger',
    'services.charger.3': 'Fitting and a walkthrough of how to use it',
    'services.shared.text': 'A shared solution for several parking spaces.',
    'services.shared.1': 'Site visit together with the board',
    'services.shared.2': 'Plan for capacity and cable routes',
    'services.shared.3': 'Fitting of charging points',
    'services.light.photo': 'Drawing of a house in cross-section with two rooms and an attic, a lit lamp, a control panel and yellow wiring around the house.',
    'services.light.text': 'Good light where you work, eat and relax.',
    'services.light.1': 'Suggestions for placement',
    'services.light.2': 'Fitting of lamps and downlights',
    'services.light.3': 'Dimmers and switches',
    'services.control.text': 'Lighting and heating controlled by a switch or your phone.',
    'services.control.1': 'Choosing a solution that fits your needs',
    'services.control.2': 'Fitting and setup',
    'services.control.3': 'Training in everyday use',
    'quote.title': 'Get a quote – Strøm & Stø (concept)',
    'quote.description': 'Request a quote from Strøm & Stø, a fictional electrician in Oslo. Concept page for a portfolio.',
    'quote.heading': 'Get a quote',
    'quote.lead': 'Describe the job you need an electrician for. This form is a demo, and nothing is sent.',
    'quote.type': 'Type of work',
    'quote.type.choose': 'Choose a service',
    'quote.type.error': 'Choose the type of work.',
    'quote.group.home': 'Home',
    'quote.group.faults': 'Fault finding and repair',
    'quote.group.ev': 'EV charging',
    'quote.group.smart': 'Smart home and lighting',
    'quote.service.circuits': 'New circuits and sockets',
    'quote.service.board': 'Fuse box upgrade',
    'quote.service.renovation': 'Wiring for renovations',
    'quote.service.fault': 'Fault finding',
    'quote.service.repair': 'Repair and replacement',
    'quote.service.charger': 'Home charger',
    'quote.service.shared': 'Charging for housing associations',
    'quote.service.light': 'Lighting',
    'quote.service.control': 'Smart home control',
    'quote.description.label': 'Description',
    'quote.description.error': 'Describe what you need help with in at least 10 characters.',
    'quote.address': 'Address (optional)',
    'quote.time': 'Preferred time',
    'quote.time.asap': 'As soon as possible',
    'quote.time.week': 'Within a week',
    'quote.time.flexible': 'Flexible',
    'quote.time.error': 'Choose when you want the work done.',
    'quote.name': 'Name',
    'quote.name.error': 'Enter your name.',
    'quote.phone': 'Phone (8 digits)',
    'quote.phone.error': 'Enter a phone number with 8 digits.',
    'quote.email': 'Email',
    'quote.email.error': 'Enter a valid email address.',
    'quote.consent': 'I agree that the details may be used to reply to my request.',
    'quote.consent.error': 'You need to agree to continue.',
    'quote.submit': 'Request a quote',
    'quote.done': 'This is a demo — the request is not sent',
    'contact.title': 'Contact – Strøm & Stø (concept)',
    'contact.description': 'Contact page for Strøm & Stø, a fictional electrician in Oslo. Concept page for a portfolio.',
    'contact.heading': 'Contact',
    'contact.lead': 'Need an electrician? Describe the job and ask for a quote.',
    'contact.quote': 'Get a quote',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.address': 'Address',
    'contact.hours': 'Opening hours',
    'contact.map': 'Stylised map, not a real one: city blocks, streets, a tram line, a river, a fjord and parks, with a yellow lightning mark in the middle wired to five smaller points.',
    'contact.urgent': 'Urgent help?',
    'contact.urgent.text': '[AKUTT-INFO]: placeholder for what to do when it is urgent',
    'notfound.title': 'Page not found – Strøm & Stø (concept)',
    'notfound.description': 'This page does not exist on the website of Strøm & Stø, a fictional electrician in Oslo.',
    'notfound.heading': 'Page not found',
    'notfound.lead': 'The address may be mistyped, or the page has moved.',
    'notfound.home': 'To the front page'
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
