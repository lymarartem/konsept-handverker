'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const names = ['feilsoking', 'elbil', 'smarthus'];

for (const name of names) {
  const file = `img/${name}.svg`;

  test(`${file} exists and is at most 25 KB`, () => {
    assert.ok(fs.statSync(path.join(root, file)).size <= 25 * 1024);
  });

  test(`${file} has no script, image or text tags and no http links`, () => {
    // The SVG namespace is an identifier, not a link, and <img> needs it.
    const svg = read(file).replace('xmlns="http://www.w3.org/2000/svg"', '');
    assert.doesNotMatch(svg, /<(script|image|text)\b/i);
    assert.doesNotMatch(svg, /https?:/i);
  });
}

for (const [page, prefix] of [['tjenester.html', ''], ['en/services.html', '../']]) {
  test(`${page}: one illustration with alt and size in each of the three groups`, () => {
    const html = read(page);
    const alts = ['feil', 'elbil', 'smarthus'].map((id, i) => {
      const section = html.match(new RegExp(`<section class="section" aria-labelledby="${id}">[\\s\\S]*?</section>`))[0];
      const images = section.match(/<img\b[^>]*>/g) || [];
      assert.strictEqual(images.length, 1, id);
      assert.ok(images[0].includes(`src="${prefix}img/${names[i]}.svg"`), id);
      assert.match(images[0], /\swidth="\d+"/);
      assert.match(images[0], /\sheight="\d+"/);
      assert.match(images[0], /\sloading="lazy"/);
      return images[0].match(/\salt="([^"]+)"/)[1];
    });
    assert.strictEqual(new Set(alts).size, 3);
  });
}
