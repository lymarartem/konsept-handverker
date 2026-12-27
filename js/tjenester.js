// Norsk tekst står i HTML. Her ligger den engelske.
(function () {
  var EN = {
    'title': 'Services – Strøm & Stø',
    'skip': 'Skip to content',
    'eyebrow': 'Electrician in Oslo',
    'heading': 'Services',
    'lead': 'Choose what you need help with. We look at the job before we name a price.',
    'nav': 'Service groups',
    'includes': 'Includes',
    'price': 'Price after site visit',
    'cta.heading': 'Need an electrician?',
    'cta': 'Get a quote',
    'concept': 'Concept — fictional brand, made by Artem Lymar',

    'bolig.name': 'Home',
    'circuits.name': 'New circuits and sockets',
    'circuits.desc': 'More outlets where you need them, with a dedicated circuit for power-hungry appliances.',
    'circuits.a': 'On-site review of your needs',
    'circuits.b': 'Cable routing and socket fitting',
    'circuits.c': 'Testing and labelling of the circuit',
    'board.name': 'Consumer unit upgrade',
    'board.desc': 'Replacing an old or full fuse box with a tidy, clearly arranged one.',
    'board.a': 'Assessment of the current unit',
    'board.b': 'Fitting new breakers and residual current devices',
    'board.c': 'Updated circuit directory',
    'renovation.name': 'Wiring for renovations',
    'renovation.desc': 'Electrical work planned together with your kitchen, bathroom or living room renovation.',
    'renovation.a': 'Plan for sockets, switches and lighting',
    'renovation.b': 'Concealed cabling before walls are closed',
    'renovation.c': 'Final fitting and testing',

    'feil.name': 'Fault finding and repair',
    'fault.name': 'Fault finding',
    'fault.desc': 'A breaker trips, lights flicker or a circuit is dead. We find the cause.',
    'fault.a': 'Measuring and checking affected circuits',
    'fault.b': 'An explanation of what is wrong',
    'fault.c': 'A proposed fix',
    'repair.name': 'Repair and replacement',
    'repair.desc': 'Damaged sockets, switches and fittings are replaced before they become a bigger problem.',
    'repair.a': 'Replacement of faulty parts',
    'repair.b': 'Checking of connections',
    'repair.c': 'Function test after the work',

    'elbil.name': 'EV charging',
    'charger.name': 'Home charger',
    'charger.desc': 'Safe charging in your garage or carport, on a dedicated circuit.',
    'charger.a': 'Assessment of your installation’s capacity',
    'charger.b': 'Fitting the charger and its circuit',
    'charger.c': 'Testing and a short walkthrough',
    'shared.name': 'Charging for housing associations',
    'shared.desc': 'A shared solution that can be expanded as more residents need charging.',
    'shared.a': 'Survey of parking and power supply',
    'shared.b': 'Proposal for staged expansion',
    'shared.c': 'Load management setup',

    'smart.name': 'Smart home and lighting',
    'light.name': 'Lighting',
    'light.desc': 'Lighting that suits the room, indoors and out.',
    'light.a': 'Plan for placement and light levels',
    'light.b': 'Fitting luminaires and spotlights',
    'light.c': 'Dimmers matched to the light sources',
    'control.name': 'Smart home control',
    'control.desc': 'Control lighting and heating from switches, your phone or a schedule.',
    'control.a': 'Choosing a system together with you',
    'control.b': 'Installation and setup',
    'control.c': 'Walkthrough of everyday use'
  };
  var KEY = 'lang';
  var nodes = document.querySelectorAll('[data-i18n]');
  var buttons = document.querySelectorAll('[data-lang]');
  var norwegian = Array.prototype.map.call(nodes, function (node) { return node.textContent; });

  function apply(lang) {
    var english = lang === 'en';
    Array.prototype.forEach.call(nodes, function (node, i) {
      node.textContent = english ? EN[node.getAttribute('data-i18n')] : norwegian[i];
    });
    Array.prototype.forEach.call(buttons, function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === (english ? 'en' : 'no')));
    });
    document.documentElement.lang = english ? 'en' : 'nb';
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* lagring er blokkert */ }

  Array.prototype.forEach.call(buttons, function (button) {
    button.addEventListener('click', function () {
      var lang = button.getAttribute('data-lang');
      apply(lang);
      try { localStorage.setItem(KEY, lang); } catch (e) { /* lagring er blokkert */ }
    });
  });

  document.querySelector('.lang').hidden = false;
  apply(saved);
})();
