// Overview: the answer box, six headline figures, three key charts and a map of the site.
import * as pop from '../data/population.js';
import * as eco from '../data/economy.js';
import * as prices from '../data/prices.js';
import * as work from '../data/work.js';
import * as soc from '../data/society.js';
import { catalogue } from '../data/catalogue.js';
import { findAnswers, answers } from '../data/answers.js';
import { prefectures } from '../data/prefectures.js';
import { kpi, panel } from '../ui.js';
import { lineChart, legend } from '../charts/line.js';
import { tileMap } from '../charts/tilemap.js';
import { esc } from '../format.js';
import { SECTIONS } from '../sections.js';

const tag = (s, route) => ({ ...s, route });

function answerList(list) {
  if (!list.length) return '<p class="none">No figure matches that yet. Try “births”, “wages” or “tourists”.</p>';
  return list.map((a) => `<a class="answer" href="#/${a.route}"><b>${esc(a.q)}</b><span>${esc(a.a)}</span><small>${esc(a.src)} →</small></a>`).join('');
}

export function render(el, params) {
  const q = params.get('q') ?? '';
  const lines = [
    { label: 'Births', start: pop.births.start, values: pop.births.values, color: 'var(--accent)' },
    { label: 'Deaths', start: pop.deaths.start, values: pop.deaths.values, color: 'var(--ink)' },
  ];
  const pay = [
    { label: 'Consumer prices', start: 2019, values: prices.cpi.values.slice(-6), color: 'var(--accent)' },
    { label: 'Nominal wages', start: prices.nominalWages.start, values: prices.nominalWages.values, color: 'var(--indigo)' },
  ];
  el.innerHTML = `
  <section class="hero">
    <div class="hero-t">
      <p class="kicker">Official figures · every number with its source and year</p>
      <h1>Japan in numbers: <span>123.8 million people, 29.3% over 65, prices rising again.</span></h1>
      <ul class="hero-stats">
        <li><b>11</b> sections</li><li><b>${catalogue.length}</b> official series</li><li><b>47</b> prefectures</li><li><b>7</b> G7 peers</li>
      </ul>
    </div>
    <form class="ask" role="search" autocomplete="off">
      <label for="ask-q">Ask the numbers</label>
      <div class="ask-row"><input id="ask-q" name="q" value="${esc(q)}" placeholder="e.g. inflation, births, tourists, debt" />
      <button type="submit">Find</button></div>
      <div class="ask-chips">${['inflation', 'births', 'wages', 'prefecture', 'debt'].map((w) => `<button type="button" data-q="${w}">${w}</button>`).join('')}</div>
      <div class="ask-out" aria-live="polite">${q ? answerList(findAnswers(q, 2)) : `<p class="none">${answers.length} quick answers from ${catalogue.length} official series.</p>`}</div>
    </form>
  </section>
  <div class="kpis">
    ${kpi(tag(pop.total, 'population'), { label: 'Population', neutral: true })}
    ${kpi(tag(pop.aged65, 'population'), { label: 'Aged 65+', neutral: true })}
    ${kpi(tag(eco.realGrowth, 'economy'), { label: 'Real GDP growth' })}
    ${kpi(tag(prices.cpi, 'prices'), { label: 'Inflation (CPI)', goodWhenDown: true })}
    ${kpi(tag(work.unemployment, 'work'), { label: 'Unemployment', goodWhenDown: true })}
    ${kpi(tag(soc.visitors, 'society'), { label: 'Foreign visitors' })}
  </div>
  <div class="grid3">
    ${panel({ title: 'Deaths now outnumber births more than 2 to 1', sub: 'Thousands a year, Japanese nationals', src: `${pop.SRC_VITAL}, 2015–2024`, body: lineChart(lines, { width: 390, height: 190, unit: 'thousand', zero: false }) + legend(lines) })}
    ${panel({ title: 'Prices are up; pay is catching up', sub: 'Yearly change, %', src: 'SBJ CPI; MHLW Monthly Labour Survey, 2019–2024', body: lineChart(pay, { width: 390, height: 190, unit: '%' }) + legend(pay) })}
    ${panel({ title: 'Where people live', sub: 'Population by prefecture, millions, 2024', src: 'SBJ Population Estimates 2024', cls: 'mapp', body: `<a href="#/prefectures" aria-label="Open the prefecture map">${tileMap(prefectures, { key: 'pop', digits: 0, scale: 'log', legend: 'fewer' })}</a>` })}
  </div>
  <nav class="index" aria-label="Sections">${SECTIONS.filter((s) => s.id !== 'overview').map((s) => `<a href="#/${s.id}"><b>${esc(s.label)}</b><span>${esc(s.blurb)}</span></a>`).join('')}</nav>`;

  const form = el.querySelector('.ask');
  const out = el.querySelector('.ask-out');
  const input = el.querySelector('#ask-q');
  const run = (text) => { out.innerHTML = answerList(findAnswers(text, 2)); };
  form.addEventListener('submit', (e) => { e.preventDefault(); run(input.value); });
  input.addEventListener('input', () => input.value.trim().length > 2 && run(input.value));
  el.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => { input.value = b.dataset.q; run(b.dataset.q); }));
}
