'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const section = (id) => html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))[0];

test('sections follow the hero in the expected order', () => {
  const positions = [
    'class="wrap hero"', 'id="tjenester"', 'id="slik-jobber-vi"', 'id="omrade"', 'class="cta"'
  ].map((marker) => html.indexOf(marker));
  assert.ok(positions.every((p) => p >= 0));
  assert.deepStrictEqual(positions, [...positions].sort((a, b) => a - b));
});

test('four service cards, each with a decorative icon and a named link', () => {
  const cards = section('tjenester').match(/<li class="card">[\s\S]*?<\/li>/g);
  const names = cards.map((card) => card.match(/<h3[^>]*>([^<]+)</)[1]);
  assert.deepStrictEqual(names, ['Elektrisk anlegg', 'Feilsøking', 'Lading av elbil', 'Smarthus']);
  for (const card of cards) {
    assert.match(card, /<svg[^>]*aria-hidden="true"/);
    assert.match(card, /<a [^>]*href="tjenester\.html"[^>]*aria-label="Les mer om [^"]+"/);
  }
});

test('work steps are in order and promise no numbers or deadlines', () => {
  const steps = section('slik-jobber-vi');
  const names = [...steps.matchAll(/<h3[^>]*>([^<]+)</g)].map((m) => m[1]);
  assert.deepStrictEqual(names, ['Befaring', 'Tilbud', 'Jobben', 'Dokumentasjon']);
  assert.doesNotMatch(steps.replace(/<[^>]+>/g, ''), /\d/);
});

test('area has an example district list and a map placeholder', () => {
  const area = section('omrade');
  assert.ok(area.includes('Eksempel på bydeler'));
  assert.ok((area.match(/<li>/g) || []).length >= 4);
  assert.match(area, /class="map" role="img" aria-label="[^"]+"/);
});

test('call-to-action band links to the quote page', () => {
  const band = html.match(/<section class="cta"[\s\S]*?<\/section>/)[0];
  assert.match(band, /href="fa-tilbud\.html"/);
  assert.ok(band.includes('Få tilbud'));
});
