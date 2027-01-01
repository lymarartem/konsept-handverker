'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('img/hero.svg exists and is at most 40 KB', () => {
  assert.ok(fs.statSync(path.join(root, 'img/hero.svg')).size <= 40 * 1024);
});

test('img/hero.svg has no scripts, rasters or external links', () => {
  // The SVG namespace is an identifier, not a link, and <img> needs it.
  const svg = read('img/hero.svg').replace('xmlns="http://www.w3.org/2000/svg"', '');
  assert.doesNotMatch(svg, /<(script|image)\b/i);
  assert.doesNotMatch(svg, /https?:/i);
});

for (const page of ['index.html', 'en/index.html']) {
  test(`${page}: the hero has an illustration with alt and size`, () => {
    const hero = read(page).match(/<section class="wrap hero">[\s\S]*?<\/section>/)[0];
    const img = hero.match(/<img\b[^>]*>/)[0];
    assert.match(img, /\salt="[^"]+"/);
    assert.match(img, /\swidth="\d+"/);
    assert.match(img, /\sheight="\d+"/);
  });
}

test('the [FOTO] placeholder is gone from the home pages and the dictionary', () => {
  for (const file of ['index.html', 'en/index.html', 'js/i18n.js']) {
    assert.ok(!read(file).includes('[FOTO]'), file);
  }
});
