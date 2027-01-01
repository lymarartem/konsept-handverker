'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { en } = require('../js/i18n.js');

const root = path.join(__dirname, '..');
const pages = ['index.html', 'tjenester.html', 'fa-tilbud.html', 'kontakt.html'];
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

for (const page of pages) {
  const html = read(page);

  test(`${page}: title, description, one h1, lang=nb, Konsept`, () => {
    assert.match(html, /<title[^>]*>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.strictEqual((html.match(/<h1[\s>]/g) || []).length, 1);
    assert.match(html, /<html lang="nb">/);
    const footer = html.match(/<footer[\s\S]*<\/footer>/)[0];
    assert.ok(footer.includes('Konsept — fiktivt merke, laget av Artem Lymar'));
    assert.ok(footer.includes('[ORG.NR]'));
  });

  test(`${page}: burger is wired to the menu`, () => {
    assert.match(html, /<button class="burger"[^>]*aria-expanded="false"[^>]*aria-controls="meny"/);
    assert.match(html, /<nav[^>]*id="meny"/);
  });

  test(`${page}: local links exist, nothing external`, () => {
    for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      assert.doesNotMatch(url, /^(https?:)?\/\//);
      if (!url.startsWith('#')) assert.ok(fs.existsSync(path.join(root, url)), url);
    }
  });

  test(`${page}: every translation key has English text`, () => {
    const keys = [
      ...[...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]),
      ...[...html.matchAll(/data-i18n-attr="[^":]+:([^"]+)"/g)].map((m) => m[1])
    ];
    for (const key of keys) assert.ok(en[key], key);
  });
}

test('home hero has both calls to action and a picture (or its placeholder)', () => {
  const main = read('index.html').match(/<main[\s\S]*<\/main>/)[0];
  assert.ok(main.includes('Få tilbud'));
  assert.ok(main.includes('Ring [TELEFON]'));
  assert.match(main, /class="photo"[\s\S]*?(?:\[FOTO\]|<img\b[^>]*\balt="[^"]+")/);
});

test('styles respect reduced motion', () => {
  assert.match(read('css/styles.css'), /prefers-reduced-motion:\s*reduce/);
});
