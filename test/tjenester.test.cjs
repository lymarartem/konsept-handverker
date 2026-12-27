const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const html = read('tjenester.html');
const script = read('js/tjenester.js');
const keys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);

// Minimal DOM: bare det skriptet bruker.
function run(saved) {
  const element = (attrs, textContent = '') => ({
    textContent,
    hidden: true,
    getAttribute: (name) => attrs[name],
    setAttribute: (name, value) => { attrs[name] = value; },
    addEventListener(type, handler) { this[type] = handler; },
  });
  const nodes = keys.map((key) => element({ 'data-i18n': key }, `no:${key}`));
  const buttons = ['no', 'en'].map((lang) => element({ 'data-lang': lang }));
  const group = element({});
  const store = new Map(saved ? [['lang', saved]] : []);
  const document = {
    documentElement: {},
    querySelectorAll: (selector) => (selector === '[data-i18n]' ? nodes : buttons),
    querySelector: () => group,
  };
  const localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  vm.runInNewContext(script, { document, localStorage });
  return { nodes, buttons, group, store, document };
}

test('fire grupper med 2–4 tjenester hver', () => {
  const groups = html.split('<section class="group"').slice(1);
  assert.strictEqual(groups.length, 4);
  for (const name of ['Bolig', 'Feilsøking og reparasjon', 'Elbillading', 'Smarthus og belysning']) {
    assert.ok(html.includes(`>${name}</h2>`), name);
  }
  for (const group of groups) {
    const services = group.split('<article class="service">').slice(1);
    assert.ok(services.length >= 2 && services.length <= 4);
    for (const service of services) {
      assert.match(service, /<h3 [^>]*>[^<]+<\/h3>\s*<p [^>]*>[^<]+<\/p>/);
      assert.match(service, /<ul>\s*<li /);
      assert.ok(service.includes('>Pris etter befaring</p>'));
    }
  }
});

test('ingen priser, og «Få tilbud» kommer etter gruppene', () => {
  assert.doesNotMatch(html + script, /\d\s*(kr\b|kroner|NOK|,-)|\bNOK\b/i);
  assert.ok(html.indexOf('>Få tilbud</a>') > html.lastIndexOf('<section class="group"'));
});

test('merket som konsept', () => {
  assert.ok(html.includes('Konsept — fiktivt merke, laget av Artem Lymar'));
});

test('alle nøkler har engelsk tekst', () => {
  const { nodes } = run('en');
  for (const node of nodes) {
    assert.ok(node.textContent && !node.textContent.startsWith('no:'), node.getAttribute('data-i18n'));
  }
});

test('språkvalget byttes, huskes og kan byttes tilbake', () => {
  const page = run();
  assert.strictEqual(page.group.hidden, false);
  assert.strictEqual(page.document.documentElement.lang, 'nb');
  page.buttons[1].click();
  assert.strictEqual(page.document.documentElement.lang, 'en');
  assert.strictEqual(page.store.get('lang'), 'en');
  assert.strictEqual(page.buttons[1].getAttribute('aria-pressed'), 'true');
  page.buttons[0].click();
  assert.strictEqual(page.nodes[0].textContent, `no:${keys[0]}`);
  assert.strictEqual(page.store.get('lang'), 'no');
});
