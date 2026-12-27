// Mobile menu: the burger button toggles the navigation.
(function () {
  'use strict';

  function init(doc) {
    const button = doc.querySelector('.burger');
    const menu = doc.getElementById('meny');

    function setOpen(open) {
      button.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
    }

    button.addEventListener('click', () => {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
    });
    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        button.focus();
      }
    });
    button.hidden = false;
  }

  if (typeof module !== 'undefined') module.exports = { init };
  else init(document);
})();
