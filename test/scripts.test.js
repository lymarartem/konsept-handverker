'use strict';
const test = require('node:test');
const assert = require('node:assert');
const i18n = require('../js/i18n.js');
const nav = require('../js/nav.js');

// Minimal stand-in for a DOM element.
function element(attributes = {}, textContent = '') {
  const listeners = {};
  const classes = new Set();
  return {
    textContent,
    hidden: true,
    focused: false,
    classList: {
      toggle: (name, on) => (on ? classes.add(name) : classes.delete(name)),
      contains: (name) => classes.has(name)
    },
    getAttribute: (name) => attributes[name],
    setAttribute: (name, value) => { attributes[name] = value; },
    addEventListener: (type, fn) => { listeners[type] = fn; },
    fire: (type, event) => listeners[type](event),
    focus() { this.focused = true; }
  };
}

function languagePage() {
  const heading = element({ 'data-i18n': 'contact.heading' }, 'Kontakt');
  const group = element({ 'data-i18n-attr': 'aria-label:lang.label', 'aria-label': 'Språk' });
  const nb = element({ 'data-lang': 'nb' });
  const english = element({ 'data-lang': 'en' });
  const lists = {
    '[data-i18n]': [heading],
    '[data-i18n-attr]': [group],
    '[data-lang]': [nb, english]
  };
  const doc = {
    documentElement: { lang: 'nb' },
    querySelectorAll: (selector) => lists[selector],
    querySelector: () => group
  };
  return { doc, heading, group, nb, english };
}

test('language switches to English and back', () => {
  const { doc, heading, group, english } = languagePage();
  i18n.applyLanguage(doc, 'en');
  assert.strictEqual(doc.documentElement.lang, 'en');
  assert.strictEqual(heading.textContent, 'Contact');
  assert.strictEqual(group.getAttribute('aria-label'), 'Language');
  assert.strictEqual(english.getAttribute('aria-pressed'), 'true');

  i18n.applyLanguage(doc, 'nb');
  assert.strictEqual(doc.documentElement.lang, 'nb');
  assert.strictEqual(heading.textContent, 'Kontakt');
  assert.strictEqual(group.getAttribute('aria-label'), 'Språk');
});

test('language choice is stored and restored', () => {
  const store = {};
  const win = {
    localStorage: {
      getItem: (key) => store[key] ?? null,
      setItem: (key, value) => { store[key] = value; }
    }
  };
  const first = languagePage();
  i18n.init(first.doc, win);
  first.english.fire('click');

  const second = languagePage();
  i18n.init(second.doc, win);
  assert.strictEqual(second.heading.textContent, 'Contact');
});

test('language switch works when storage is blocked', () => {
  const win = { get localStorage() { throw new Error('blocked'); } };
  const { doc, heading, group, english } = languagePage();
  i18n.init(doc, win);
  english.fire('click');
  assert.strictEqual(heading.textContent, 'Contact');
  assert.strictEqual(group.hidden, false);
});

test('burger opens, closes, and Escape returns focus', () => {
  const button = element({ 'aria-expanded': 'false' });
  const menu = element();
  const doc = element();
  doc.querySelector = () => button;
  doc.getElementById = () => menu;
  nav.init(doc);
  assert.strictEqual(button.hidden, false);

  button.fire('click');
  assert.strictEqual(button.getAttribute('aria-expanded'), 'true');
  assert.ok(menu.classList.contains('is-open'));

  button.fire('click');
  assert.strictEqual(button.getAttribute('aria-expanded'), 'false');
  assert.ok(!menu.classList.contains('is-open'));

  button.fire('click');
  doc.fire('keydown', { key: 'Escape' });
  assert.strictEqual(button.getAttribute('aria-expanded'), 'false');
  assert.strictEqual(button.focused, true);
});
