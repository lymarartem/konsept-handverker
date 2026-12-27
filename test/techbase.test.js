'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const html = (dir) => fs.readdirSync(path.join(root, dir))
  .filter((name) => name.endsWith('.html'))
  .map((name) => path.posix.join(dir, name));
const pages = [...html('.'), ...html('en')];
const site = 'https://lymarartem.github.io/konsept-handverker/';

test('technical files exist', () => {
  for (const file of ['favicon.svg', '404.html', 'en/404.html', 'robots.txt', 'sitemap.xml']) {
    assert.ok(fs.existsSync(path.join(root, file)), file);
  }
});

test('every page links the favicon', () => {
  for (const page of pages) {
    const href = page.startsWith('en/') ? '../favicon.svg' : 'favicon.svg';
    assert.ok(read(page).includes(`<link rel="icon" href="${href}" type="image/svg+xml">`), page);
  }
});

test('robots.txt points to the sitemap', () => {
  assert.ok(read('robots.txt').split(/\r?\n/).includes(`Sitemap: ${site}sitemap.xml`));
});

test('sitemap lists exactly the pages, without 404', () => {
  const listed = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expected = pages
    .filter((page) => path.posix.basename(page) !== '404.html')
    .map((page) => site + page.replace(/index\.html$/, ''));
  assert.deepStrictEqual(listed.sort(), expected.sort());
});

test('404 pages link home and to the quote form, and are not indexed', () => {
  for (const [page, quote] of [['404.html', 'fa-tilbud.html'], ['en/404.html', 'get-a-quote.html']]) {
    const main = read(page).match(/<main[\s\S]*<\/main>/)[0];
    assert.ok(main.includes('href="index.html"'), page);
    assert.ok(main.includes(`href="${quote}"`), page);
    assert.ok(read(page).includes('<meta name="robots" content="noindex">'), page);
  }
});

test('404.html leaves a nested missing address for the real 404 page', () => {
  const script = read('404.html').match(/<script>([\s\S]*?)<\/script>/)[1];
  const target = (pathname) => {
    let to = null;
    new Function('location', script)({ pathname, replace: (url) => { to = url; } });
    return to;
  };
  assert.strictEqual(target('/konsept-handverker/nope'), null);
  assert.strictEqual(target('/konsept-handverker/404.html'), null);
  assert.strictEqual(target('/konsept-handverker/a/b'), '/konsept-handverker/404.html');
  assert.strictEqual(target('/konsept-handverker/en/nope'), '/konsept-handverker/en/404.html');
});
