// Checks for the site's arithmetic and data: node --test test/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adjustForPrices, priceIndex } from '../app/js/calc.js';
import { cpi } from '../app/js/data/prices.js';
import { findAnswers, answers } from '../app/js/data/answers.js';
import { catalogue, toCsv, latest } from '../app/js/data/catalogue.js';
import { prefectures } from '../app/js/data/prefectures.js';
import { pyramid, bandForBirthYear, total } from '../app/js/data/population.js';
import { measures, rankOfJapan } from '../app/js/data/compare.js';
import { change, signed } from '../app/js/format.js';

test('CPI series runs 1980-2024 with no gaps', () => {
  assert.equal(cpi.start, 1980);
  assert.equal(cpi.values.length, 45);
});

test('price calculator: same year is unchanged, later years chain the yearly changes', () => {
  assert.equal(adjustForPrices(cpi, 10000, 2000, 2000).value, 10000);
  const r = adjustForPrices(cpi, 100, 2021, 2024);
  assert.ok(Math.abs(r.value - 100 * 1.025 * 1.032 * 1.027) < 1e-9);
  const back = adjustForPrices(cpi, r.value, 2024, 2021);
  assert.ok(Math.abs(back.value - 100) < 1e-9);
  assert.equal(priceIndex(cpi)[1980], 100);
  assert.throws(() => adjustForPrices(cpi, 1, 1970, 2024), RangeError);
});

test('47 prefectures, each on its own tile, adding up to the national total', () => {
  assert.equal(prefectures.length, 47);
  const spots = new Set(prefectures.map((p) => `${p.col},${p.row}`));
  assert.equal(spots.size, 47);
  const sum = prefectures.reduce((s, p) => s + p.pop, 0) / 1000;
  assert.ok(Math.abs(sum - latest(total).value) < 0.5, `prefectures sum ${sum}`);
});

test('pyramid bands line up and the generation finder picks the right band', () => {
  assert.equal(pyramid.men.length, pyramid.bands.length);
  assert.equal(pyramid.women.length, pyramid.bands.length);
  assert.equal(pyramid.bands[bandForBirthYear(1975)], '45-49');
  assert.equal(pyramid.bands[bandForBirthYear(1930)], '90+');
  assert.equal(pyramid.bands[bandForBirthYear(2024)], '0-4');
});

test('every series names its source and unit, and its CSV has one row per year', () => {
  for (const s of catalogue) {
    assert.ok(s.source && s.unit && s.route, s.id);
    const rows = toCsv(s).trim().split('\n');
    assert.equal(rows.length, s.values.length + 2, s.id);
    assert.equal(rows.at(-1), `${s.start + s.values.length - 1},${s.values.at(-1)}`);
  }
});

test('answer box finds the obvious answers and nothing for nonsense', () => {
  assert.equal(findAnswers('inflation')[0].route, 'prices');
  assert.equal(findAnswers('how many tourists')[0].route, 'society');
  assert.equal(findAnswers('births')[0].route, 'population');
  assert.deepEqual(findAnswers('zzqx'), []);
  for (const a of answers) assert.ok(!/undefined|NaN/.test(a.a), a.q);
});

test('G7 table: seven values each and Japan ranked correctly', () => {
  for (const m of measures) assert.equal(m.values.length, 7, m.id);
  assert.equal(rankOfJapan(measures.find((m) => m.id === 'debt')), 1);
  assert.equal(rankOfJapan(measures.find((m) => m.id === 'unemp')), 7);
});

test('formatting of changes', () => {
  assert.equal(signed(-1.4), '−1.4');
  assert.equal(change({ unit: '%', values: [2.6, 2.5] }).label, '−0.1 pp');
  assert.equal(change({ unit: 'million', values: [100, 110] }).label, '+10.0%');
});
