'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const texts = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>([^<]*)</${tag}>`, 'g'))].map((m) => m[1]);

for (const [page, services, quote, headings, steps] of [
  ['index.html', 'tjenester.html', 'fa-tilbud.html',
    ['Tjenester', 'Slik jobber vi', 'Vi dekker', 'Trenger du elektriker?'],
    ['Befaring', 'Tilbud', 'Jobben', 'Dokumentasjon']],
  ['en/index.html', 'services.html', 'get-a-quote.html',
    ['Services', 'How we work', 'Areas we cover', 'Need an electrician?'],
    ['Site visit', 'Quote', 'The job', 'Documentation']]
]) {
  const main = read(page).match(/<main[\s\S]*<\/main>/)[0];

  test(`${page}: four sections follow the hero in order`, () => {
    assert.deepStrictEqual(texts(main, 'h2'), headings);
    assert.ok(main.indexOf('class="wrap hero"') < main.indexOf('<h2'));
  });

  test(`${page}: four service cards with an icon and a link`, () => {
    const cards = [...main.matchAll(/<li class="card">[\s\S]*?<\/li>/g)].map((m) => m[0]);
    assert.strictEqual(cards.length, 4);
    for (const card of cards) {
      assert.match(card, /<svg[^>]*aria-hidden="true"/);
      assert.ok(card.includes(`href="${services}"`));
    }
  });

  test(`${page}: steps, districts, map (or its placeholder) and call to action`, () => {
    assert.deepStrictEqual(texts(main.match(/<ol[\s\S]*?<\/ol>/)[0], 'h3'), steps);
    assert.match(main, /<ul class="districts">(\s*<li>[^<]+<\/li>){4,}\s*<\/ul>/);
    assert.match(main, /class="districts"[\s\S]*?class="photo"[\s\S]*?(?:\[KART\]|<img\b[^>]*\balt="[^"]+")/);
    assert.ok(main.match(/<section class="band"[\s\S]*?<\/section>/)[0].includes(`href="${quote}"`));
  });
}
