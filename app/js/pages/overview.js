// Overview: the answer box, six headline figures, three key charts and a map of the site.
import * as pop from '../data/population.js';
import * as eco from '../data/economy.js';
import * as prices from '../data/prices.js';
import * as work from '../data/work.js';
import * as soc from '../data/society.js';
import { catalogue } from '../data/catalogue.js';
import { findAnswers, answers } from '../data/answers.js';
import { COUNTRIES, measures, rankOfJapan } from '../data/compare.js';
import { kpi, panel, toggle, onToggle } from '../ui.js';
import { lineChart, legend } from '../charts/line.js';
import { columns, hbars } from '../charts/bars.js';
import { esc } from '../format.js';
import { SECTIONS } from '../sections.js';

const tag = (s, route) => ({ ...s, route });

function answerList(list) {
  if (!list.length) return '<p class="none">No figure matches that yet. Try “births”, “wages” or “tourists”.</p>';
  return list.map((a) => `<a class="answer" href="#/${a.route}"><b>${esc(a.q)}</b><span>${esc(a.a)}</span><small>${esc(a.src)} →</small></a>`).join('');
}

const G7_PICKS = ['aged', 'life', 'debt', 'gdppc'];

// The ledger: one row per figure a visitor most often looks up, with its period and publisher.
const LEDGER = [
  ['Nominal GDP', `¥${eco.nominalGdp.values.at(-1)} tn`, '2024', 'Cabinet Office'],
  ['GDP per head', `US$${eco.gdpPerCapitaUsd.value.toLocaleString('en')}`, '2024', 'IMF WEO'],
  ['Government debt', `${eco.publicDebt.value}% of GDP`, '2024', 'IMF WEO'],
  ['BoJ policy rate', `${eco.policyRate.value}%`, 'Jan 2025', 'Bank of Japan'],
  ['Births', `${pop.births.values.at(-1)} k`, '2024', 'MHLW'],
  ['Fertility rate', `${pop.fertility.values.at(-1)}`, '2024', 'MHLW'],
  ['Life exp. women/men', `${pop.lifeExpectancy.women} / ${pop.lifeExpectancy.men}`, '2024', 'MHLW'],
  ['Foreign residents', `${pop.foreignResidents.values.at(-1)} m`, 'end 2024', 'ISA'],
];

function ledgerTable() {
  return `<table class="tbl ledger-t"><thead><tr><th>Indicator</th><th>Value</th><th>Period</th><th>Source</th></tr></thead><tbody>
    ${LEDGER.map((r) => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}</tbody></table>`;
}

function birthsDeaths(view) {
  if (view === 'gap') {
    const gap = { label: 'Natural change', start: pop.births.start, values: pop.births.values.map((b, i) => Math.round(b - pop.deaths.values[i])) };
    return columns(gap, { width: 390, height: 206, unit: 'thousand' });
  }
  const lines = [
    { label: 'Births', start: pop.births.start, values: pop.births.values, color: 'var(--accent)' },
    { label: 'Deaths', start: pop.deaths.start, values: pop.deaths.values, color: 'var(--ink)' },
  ];
  return lineChart(lines, { width: 390, height: 186, unit: 'thousand', zero: false }) + legend(lines);
}

export function render(el, params) {
  const q = params.get('q') ?? '';
  el.innerHTML = `
  <section class="hero">
    <div class="hero-t">
      <p class="kicker">Official figures · every number with its source and year</p>
      <h1>Japan in numbers: <span>123.8 million people, 29.3% over 65, prices rising again.</span></h1>
      <p class="stamp">Edition of November 2026 · latest annual figures (2024; wages 2025) · ${catalogue.length} series · 47 prefectures</p>
      <nav class="tools" aria-label="Tools">
        <a href="#/prices">¥ Yen calculator</a><a href="#/population?born=1990">Find your generation</a>
        <a href="#/prefectures">Prefecture map</a><a href="#/compare">Compare G7</a><a href="#/data">Download CSV</a>
      </nav>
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
    ${kpi(tag(pop.total, 'population'), { label: 'Population', neutral: true, format: (v) => v.toFixed(1) })}
    ${kpi(tag(pop.aged65, 'population'), { label: 'Aged 65+', neutral: true })}
    ${kpi(tag(eco.realGrowth, 'economy'), { label: 'Real GDP growth' })}
    ${kpi(tag(prices.cpi, 'prices'), { label: 'Inflation (CPI)', goodWhenDown: true })}
    ${kpi(tag(work.unemployment, 'work'), { label: 'Unemployment', goodWhenDown: true })}
    ${kpi(tag(soc.visitors, 'society'), { label: 'Foreign visitors' })}
  </div>
  <div class="grid3">
    ${panel({ title: 'Deaths outnumber births 2.3 to 1', sub: 'Thousands a year, Japanese nationals', src: `${pop.SRC_VITAL}, 2015–2024`, tools: toggle('bd', [['both', 'Births & deaths'], ['gap', 'Natural change']], 'both'), body: `<div id="bd-chart">${birthsDeaths('both')}</div>` })}
    ${panel({ title: 'Japan among the G7', sub: '<span id="g7-sub"></span>', src: 'IMF WEO; OECD; UN WPP 2024', tools: toggle('g7', G7_PICKS.map((id) => [id, measures.find((m) => m.id === id).label.replace('Life expectancy at birth', 'Life exp.').replace('Government debt', 'Debt').replace('Share aged 65+', 'Aged 65+')]), 'aged'), body: '<div id="g7-chart"></div><p class="callout">The G7’s oldest population, longest lives and heaviest debt, but its lowest income per head. <a href="#/compare">All 7 measures →</a></p>' })}
    ${panel({ title: 'Key figures ledger', sub: 'Latest value, period and publisher', src: 'Publishers as listed; rounded', cls: 'ledger', tools: '<button type="button" class="btn sm" id="ledger-csv">CSV</button>', body: ledgerTable() })}
  </div>
  <nav class="index" aria-label="Sections">${SECTIONS.filter((s) => s.id !== 'overview').map((s) => `<a href="#/${s.id}"><b>${esc(s.label)}</b><span>${esc(s.blurb)}</span></a>`).join('')}</nav>`;

  onToggle(el, 'bd', (v) => { el.querySelector('#bd-chart').innerHTML = birthsDeaths(v); });
  const drawG7 = (id) => {
    const m = measures.find((x) => x.id === id);
    el.querySelector('#g7-sub').innerHTML = `${esc(m.label)} (${esc(m.unit)}), ${m.year}: Japan <b>${rankOfJapan(m)} of 7</b>`;
    el.querySelector('#g7-chart').innerHTML = hbars(COUNTRIES.map((c, i) => [c, m.values[i]]).sort((a, b) => b[1] - a[1]), { highlight: 'Japan', digits: 1 });
  };
  drawG7('aged');
  onToggle(el, 'g7', drawG7);
  el.querySelector('#ledger-csv').addEventListener('click', () => {
    const csv = ['indicator,value,period,source', ...LEDGER.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n') + '\n';
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    Object.assign(document.createElement('a'), { href: url, download: 'japan-key-figures.csv' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  const form = el.querySelector('.ask');
  const out = el.querySelector('.ask-out');
  const input = el.querySelector('#ask-q');
  const run = (text) => { out.innerHTML = answerList(findAnswers(text, 2)); };
  form.addEventListener('submit', (e) => { e.preventDefault(); run(input.value); });
  input.addEventListener('input', () => input.value.trim().length > 2 && run(input.value));
  el.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => { input.value = b.dataset.q; run(b.dataset.q); }));
}
