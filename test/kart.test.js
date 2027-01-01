'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const pages = ['index.html', 'en/index.html', 'kontakt.html', 'en/contact.html'];

test('img/kart.svg exists and is at most 40 KB', () => {
  assert.ok(fs.statSync(path.join(root, 'img/kart.svg')).size <= 40 * 1024);
});

test('img/kart.svg has no script, image or text tags and no http links', () => {
  // The SVG namespace is an identifier, not a link, and <img> needs it.
  const svg = read('img/kart.svg').replace('xmlns="http://www.w3.org/2000/svg"', '');
  assert.doesNotMatch(svg, /<(script|image|text)\b/i);
  assert.doesNotMatch(svg, /https?:/i);
});

for (const page of pages) {
  test(`${page}: the map is an image with alt and size`, () => {
    const img = read(page).match(/<img\b[^>]*img\/kart\.svg"[^>]*>/);
    assert.ok(img);
    assert.match(img[0], /\salt="[^"]+"/);
    assert.match(img[0], /\swidth="\d+"/);
    assert.match(img[0], /\sheight="\d+"/);
  });
}

test('the [KART] placeholder is gone from the pages and the dictionary', () => {
  for (const file of [...pages, 'js/i18n.js']) {
    assert.ok(!read(file).includes('[KART]'), file);
  }
});
