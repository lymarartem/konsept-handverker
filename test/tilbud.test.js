'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { validate, init } = require('../js/tilbud.js');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const fields = ['type', 'description', 'time', 'name', 'phone', 'email', 'consent'];
const good = {
  type: 'fault',
  description: 'Sikringen går',
  time: 'week',
  name: 'Kari',
  phone: '12 34 56 78',
  email: 'kari@test.invalid',
  consent: true
};

test('complete values are valid', () => {
  assert.deepStrictEqual(validate(good), []);
});

test('empty form reports every field in page order', () => {
  const empty = { type: '', description: '  ', time: '', name: '', phone: '', email: '', consent: false };
  assert.deepStrictEqual(validate(empty), fields);
});

test('description needs at least 10 characters, not counting outer spaces', () => {
  for (const description of ['', '123456789', '   123456789   ']) {
    assert.deepStrictEqual(validate({ ...good, description }), ['description'], description);
  }
  assert.deepStrictEqual(validate({ ...good, description: '1234567890' }), []);
});

test('NO and EN mark the description as required with a minimum length', () => {
  for (const file of ['fa-tilbud.html', 'en/get-a-quote.html']) {
    const textarea = read(file).match(/<textarea[^>]*id="f-description"[^>]*>/)[0];
    assert.match(textarea, /\brequired\b/, file);
    assert.match(textarea, /minlength="10"/, file);
    assert.match(read(file), /id="f-description-error"[^>]*>[^<]*10 /, file);
  }
});

test('phone must be exactly 8 digits', () => {
  for (const phone of ['1234567', '123456789', '1234567a', '+4712345678']) {
    assert.deepStrictEqual(validate({ ...good, phone }), ['phone'], phone);
  }
  assert.deepStrictEqual(validate({ ...good, phone: '12345678' }), []);
});

test('e-mail needs a name, @ and a domain', () => {
  for (const email of ['kari', 'kari@', '@test.invalid', 'kari@test', 'ka ri@test.invalid']) {
    assert.deepStrictEqual(validate({ ...good, email }), ['email'], email);
  }
});

// Minimal stand-in for the form page.
function page() {
  const make = () => {
    const attributes = {};
    const listeners = {};
    return {
      attributes,
      value: '',
      checked: false,
      hidden: true,
      disabled: true,
      focused: false,
      setAttribute: (name, value) => { attributes[name] = value; },
      removeAttribute: (name) => { delete attributes[name]; },
      addEventListener: (type, fn) => { listeners[type] = fn; },
      fire: (type, event) => listeners[type](event),
      focus() { this.focused = true; }
    };
  };
  const ids = { 'f-done': make() };
  for (const field of fields) {
    ids['f-' + field] = make();
    ids[`f-${field}-error`] = make();
  }
  const form = make();
  const button = make();
  const radio = make();
  let time = null;
  const doc = {
    getElementById: (id) => ids[id],
    querySelector: (selector) => ({
      'form[data-demo]': form,
      'form[data-demo] [type="submit"]': button,
      'input[name="time"]': radio,
      'input[name="time"]:checked': time
    })[selector]
  };
  const fill = () => {
    for (const field of fields) ids['f-' + field].value = good[field];
    ids['f-consent'].checked = true;
    time = { value: good.time };
  };
  const submit = () => {
    let prevented = false;
    form.fire('submit', { preventDefault: () => { prevented = true; } });
    return prevented;
  };
  return { doc, ids, form, button, fill, submit };
}

test('invalid submit marks fields, links messages and focuses the first', () => {
  const { doc, ids, button, submit } = page();
  init(doc);
  assert.strictEqual(button.disabled, false);
  assert.strictEqual(submit(), true);
  for (const field of fields) {
    assert.strictEqual(ids['f-' + field].attributes['aria-invalid'], 'true', field);
    assert.strictEqual(ids['f-' + field].attributes['aria-describedby'], `f-${field}-error`);
    assert.strictEqual(ids[`f-${field}-error`].hidden, false);
  }
  assert.strictEqual(ids['f-type'].focused, true);
  assert.strictEqual(ids['f-done'].hidden, true);
});

test('fixing the form clears messages and shows the demo confirmation', () => {
  const { doc, ids, form, fill, submit } = page();
  init(doc);
  submit();
  fill();
  form.fire('input');
  for (const field of fields) {
    assert.strictEqual(ids['f-' + field].attributes['aria-invalid'], undefined, field);
    assert.strictEqual(ids[`f-${field}-error`].hidden, true);
  }
  assert.strictEqual(submit(), true);
  assert.strictEqual(ids['f-done'].hidden, false);
  assert.strictEqual(ids['f-done'].focused, true);
  form.fire('change');
  assert.strictEqual(ids['f-done'].hidden, true);
});

test('page has a demo form that cannot reach the network', () => {
  const html = read('fa-tilbud.html');
  const form = html.match(/<form[^>]*>/)[0];
  assert.match(form, /data-demo/);
  assert.match(form, /method="dialog"/);
  assert.doesNotMatch(form, /action=/);
  assert.match(html, /<button[^>]*type="submit"[^>]*disabled/);
  assert.match(html, /Dette er en demo — forespørselen sendes ikke/);
  assert.match(html, /<script src="js\/tilbud\.js" defer>/);
  for (const field of fields) {
    assert.ok(html.includes(`id="f-${field}"`), field);
    assert.ok(html.includes(`id="f-${field}-error"`), field);
  }
  assert.doesNotMatch(read('js/tilbud.js'), /fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage/);
});
