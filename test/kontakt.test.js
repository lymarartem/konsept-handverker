'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

for (const [page, quote, urgent] of [
  ['kontakt.html', 'fa-tilbud.html', 'Akutt hjelp?'],
  ['en/contact.html', 'get-a-quote.html', 'Urgent help?']
]) {
  const main = read(page).match(/<main[\s\S]*<\/main>/)[0];

  test(`${page}: contact placeholders, urgent block and map`, () => {
    for (const text of ['[TELEFON]', '[E-POST]', '[ADRESSE]', '[ÅPNINGSTIDER]', '[AKUTT-INFO]', urgent]) {
      assert.ok(main.includes(text), text);
    }
    assert.match(main, /class="photo"[\s\S]*?(?:\[KART\]|<img\b[^>]*\balt="[^"]+")/);
    assert.match(main, /class="contact__phone"[\s\S]*?<dd>\[TELEFON\]<\/dd>/);
  });

  test(`${page}: no form and no tel or mailto links, quote link instead`, () => {
    assert.doesNotMatch(main, /<form|href="(tel|mailto):/);
    assert.ok(main.includes(`href="${quote}"`));
  });
}
