'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { en } = require('../js/i18n.js');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const pairs = {
  'index.html': 'en/index.html',
  'tjenester.html': 'en/services.html',
  'fa-tilbud.html': 'en/get-a-quote.html',
  'kontakt.html': 'en/contact.html',
  '404.html': 'en/404.html'
};

// Path from the repository root that a relative link on a page points to.
const resolve = (page, url) => path.posix.join(path.posix.dirname(page), url);

test('every Norwegian page has an English pair and the other way round', () => {
  const html = (dir) => fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.html'));
  assert.deepStrictEqual(html('.').sort(), Object.keys(pairs).sort());
  assert.deepStrictEqual(html('en').map((f) => 'en/' + f).sort(), Object.values(pairs).sort());
});

for (const [no, english] of Object.entries(pairs)) {
  for (const [page, lang] of [[no, 'nb'], [english, 'en']]) {
    test(`${page}: lang, switcher and hreflang point to the pair`, () => {
      const html = read(page);
      assert.ok(html.includes(`<html lang="${lang}">`));
      const switcher = html.match(/<div class="lang"[\s\S]*?<\/div>/)[0];
      const links = [...switcher.matchAll(/<a href="([^"]+)" lang="(\w+)"[^>]*>/g)];
      assert.deepStrictEqual(
        links.map(([, url, to]) => [to, resolve(page, url)]),
        [['nb', no], ['en', english]]
      );
      for (const [tag, , to] of links) assert.strictEqual(tag.includes('aria-current="true"'), to === lang);
      const alternates = [...html.matchAll(/<link rel="alternate" hreflang="(\w+)" href="([^"]+)">/g)];
      assert.deepStrictEqual(
        alternates.map(([, to, url]) => [to, resolve(page, url)]),
        [['nb', no], ['en', english]]
      );
      assert.doesNotMatch(html, /i18n\.js/);
    });
  }

  test(`${english}: translated, marked as concept, links work`, () => {
    const source = read(no);
    const html = read(english).replace(/&amp;/g, '&');
    const keys = [
      ...[...source.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]),
      ...[...source.matchAll(/data-i18n-attr="[^":]+:([^"]+)"/g)].map((m) => m[1])
    ];
    for (const key of keys) assert.ok(html.includes(en[key]), key);
    assert.match(html, /<footer[\s\S]*Concept — fictional brand, made by Artem Lymar[\s\S]*<\/footer>/);
    assert.strictEqual((html.match(/<h1[\s>]/g) || []).length, 1);
    assert.match(html, /<meta name="viewport"/);
    for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      assert.doesNotMatch(url, /^(https?:)?\/\//);
      if (!url.startsWith('#')) assert.ok(fs.existsSync(path.join(root, resolve(english, url))), url);
    }
  });
}

test('English form has the same fields as the Norwegian one', () => {
  const controls = (file) => [...read(file).matchAll(/\s(?:id|name|value|type)="([^"]*)"/g)].map((m) => m[0]);
  assert.deepStrictEqual(controls('en/get-a-quote.html'), controls('fa-tilbud.html'));
  assert.match(read('en/get-a-quote.html'), /<script src="\.\.\/js\/tilbud\.js" defer>/);
});
