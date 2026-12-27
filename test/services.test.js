'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

for (const [page, quote, groups, price] of [
  ['tjenester.html', 'fa-tilbud.html',
    ['Bolig', 'Feilsøking og reparasjon', 'Elbillading', 'Smarthus og belysning'],
    'Pris etter befaring'],
  ['en/services.html', 'get-a-quote.html',
    ['Home', 'Fault finding and repair', 'EV charging', 'Smart home and lighting'],
    'Price after a site visit']
]) {
  const main = read(page).match(/<main[\s\S]*<\/main>/)[0];
  const sections = [...main.matchAll(/<section class="section"[\s\S]*?<\/section>/g)].map((m) => m[0]);

  test(`${page}: four service groups in order`, () => {
    assert.deepStrictEqual(sections.map((s) => s.match(/<h2[^>]*>([^<]+)<\/h2>/)[1]), groups);
  });

  test(`${page}: 2-4 services per group with description, contents and price line`, () => {
    for (const section of sections) {
      const offers = section.split('<li class="offer">').slice(1);
      assert.ok(offers.length >= 2 && offers.length <= 4);
      for (const offer of offers) {
        assert.match(offer, /<h3[^>]*>[^<]+<\/h3>\s*<p[^>]*>[^<]+<\/p>\s*<ul class="includes">(\s*<li[^>]*>[^<]+<\/li>)+/);
        assert.ok(offer.includes(`>${price}</p>`));
      }
    }
  });

  test(`${page}: no amounts, quote button at the end`, () => {
    assert.doesNotMatch(main.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''), /\d|\bkr\b|NOK/i);
    const last = main.slice(main.lastIndexOf('<section'));
    assert.ok(last.includes(`<a class="button" href="${quote}"`));
  });
}
