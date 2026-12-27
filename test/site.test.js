'use strict';
// Site-wide checks. Pages are discovered, so a new page is covered automatically.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const list = (dir, ext) => fs.readdirSync(path.join(root, dir))
  .filter((name) => name.endsWith(ext))
  .map((name) => path.posix.join(dir, name));
const pages = [...list('.', '.html'), ...list('en', '.html')];

// GitHub Pages is case-sensitive, Windows is not: compare every path segment.
function existsExactly(file) {
  let dir = root;
  for (const part of file.split('/')) {
    if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(part)) return false;
    dir = path.join(dir, part);
  }
  return fs.statSync(dir).isFile();
}

for (const page of pages) {
  test(`${page}: links and resources lead to existing files and anchors`, () => {
    for (const [, url] of read(page).matchAll(/\s(?:href|src)="([^"]*)"/g)) {
      // Absolute and root-relative paths break on a project site or a double click.
      assert.doesNotMatch(url, /^([a-z]+:|\/)/i, url);
      assert.ok(url !== '' && url !== '#', `empty link "${url}"`);
      const [file, anchor] = url.split('#');
      const target = file ? path.posix.join(path.posix.dirname(page), file) : page;
      assert.ok(existsExactly(target), url);
      if (anchor) assert.ok(read(target).includes(`id="${anchor}"`), url);
    }
  });

  test(`${page}: head, one h1, no skipped heading levels`, () => {
    const html = read(page);
    assert.match(html, /<html lang="(nb|en)">/);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
    assert.match(html, /<title[^>]*>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]{50,160}"/);
    const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    assert.strictEqual(levels.filter((level) => level === 1).length, 1);
    assert.strictEqual(levels[0], 1);
    levels.forEach((level, i) => assert.ok(i === 0 || level <= levels[i - 1] + 1, `h${level}`));
  });

  test(`${page}: images and icons are named or hidden`, () => {
    const html = read(page);
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) assert.match(tag, /\salt="/);
    for (const [tag] of html.matchAll(/<svg\b[^>]*>/g)) assert.match(tag, /aria-hidden="true"|aria-label="[^"]+"/);
  });
}

for (const [name, pattern] of [
  ['title', /<title[^>]*>([^<]+)<\/title>/],
  ['description', /<meta name="description" content="([^"]+)"/]
]) {
  test(`every page has its own ${name}`, () => {
    const values = pages.map((page) => read(page).match(pattern)[1]);
    assert.strictEqual(new Set(values).size, values.length, values.join('\n'));
  });
}

const css = read('css/styles.css');

test('text colours reach AA contrast on their backgrounds', () => {
  const color = (name) => css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, 'i'))[1];
  const luminance = (hex) => [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  const contrast = (a, b) => {
    const [low, high] = [luminance(color(a)), luminance(color(b))].sort((x, y) => x - y);
    return (high + 0.05) / (low + 0.05);
  };
  for (const [text, background] of [
    ['ink', 'bg'], ['ink', 'surface'], ['ink', 'accent'], ['muted', 'bg'], ['muted', 'surface'], ['bg', 'ink']
  ]) {
    assert.ok(contrast(text, background) >= 4.5, `${text} on ${background}`);
  }
});

test('yellow is never a text colour, focus stays visible', () => {
  assert.doesNotMatch(css, /(?<![-\w])color:\s*var\(--color-accent\)/);
  assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*3px solid/);
  assert.doesNotMatch(css, /outline:\s*(none|0)\b/);
});

test('CSS and JS stay light', () => {
  const size = (files) => files.reduce((sum, file) => sum + fs.statSync(path.join(root, file)).size, 0);
  assert.ok(size(list('css', '.css')) < 20 * 1024);
  assert.ok(size(list('js', '.js')) < 20 * 1024);
});
