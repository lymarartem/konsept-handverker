// Demo quote form: validates on the client and never sends anything.
// All messages live in the HTML, so the language switch translates them too.
(function () {
  'use strict';

  const filled = (value) => typeof value === 'string' && value.trim() !== '';

  // In page order, so the first invalid field is the one that gets focus.
  const rules = {
    type: filled,
    description: (value) => String(value).trim().length >= 10,
    time: filled,
    name: filled,
    phone: (value) => /^\d{8}$/.test(String(value).replace(/\s/g, '')),
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim()),
    consent: (value) => value === true
  };

  // Returns the names of the invalid fields.
  function validate(values) {
    return Object.keys(rules).filter((field) => !rules[field](values[field]));
  }

  function init(doc) {
    const form = doc.querySelector('form[data-demo]');
    const done = doc.getElementById('f-done');
    const control = (field) => doc.getElementById('f-' + field);
    const marked = new Set();

    function read() {
      const values = {};
      for (const field of Object.keys(rules)) values[field] = control(field).value;
      const time = doc.querySelector('input[name="time"]:checked');
      values.time = time ? time.value : '';
      values.consent = control('consent').checked;
      return values;
    }

    function mark(field, invalid) {
      const element = control(field);
      doc.getElementById('f-' + field + '-error').hidden = !invalid;
      if (invalid) {
        marked.add(field);
        element.setAttribute('aria-invalid', 'true');
        element.setAttribute('aria-describedby', 'f-' + field + '-error');
      } else {
        marked.delete(field);
        element.removeAttribute('aria-invalid');
        element.removeAttribute('aria-describedby');
      }
    }

    // Clears messages as soon as the visitor fixes a field.
    function recheck() {
      done.hidden = true;
      const invalid = validate(read());
      for (const field of [...marked]) {
        if (!invalid.includes(field)) mark(field, false);
      }
    }

    form.addEventListener('input', recheck);
    form.addEventListener('change', recheck);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const invalid = validate(read());
      for (const field of Object.keys(rules)) mark(field, invalid.includes(field));
      done.hidden = invalid.length > 0;
      if (!invalid.length) done.focus();
      else if (invalid[0] === 'time') doc.querySelector('input[name="time"]').focus();
      else control(invalid[0]).focus();
    });

    // Our messages replace the browser's bubbles. The button is disabled in the
    // HTML so that the form cannot be submitted before this script has run.
    form.noValidate = true;
    doc.querySelector('form[data-demo] [type="submit"]').disabled = false;
  }

  if (typeof module !== 'undefined') module.exports = { validate, init };
  else init(document);
})();
