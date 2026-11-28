// Prices & pay: 45 years of inflation, wages against prices, and a yen value calculator.
import * as prices from '../data/prices.js';
import { adjustForPrices } from '../calc.js';
import { kpi, panel, pageHead, toggle, onToggle } from '../ui.js';
import { lineChart, legend } from '../charts/line.js';
import { columns } from '../charts/bars.js';
import { num, yen, esc } from '../format.js';

const r = (s) => ({ ...s, route: 'prices' });
const FIRST = prices.cpi.start;
const LAST = prices.cpi.start + prices.cpi.values.length - 1;

function calcText(amount, from, to) {
  const res = adjustForPrices(prices.cpi, amount, from, to);
  return `<b>${yen(amount)}</b> in ${from} buys what <b>${yen(res.value)}</b> bought in ${to}: prices ${res.changePct >= 0 ? 'rose' : 'fell'} <b>${num(Math.abs(res.changePct), 1)}%</b> in all.`;
}

export function render(el) {
  const range = (sel) => Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i).map((y) => `<option${y === sel ? ' selected' : ''}>${y}</option>`).join('');
  const pay = [
    { label: 'Consumer prices', start: 2019, values: prices.cpi.values.slice(-6), color: 'var(--accent)' },
    { label: 'Nominal wages', start: 2019, values: prices.nominalWages.values, color: 'var(--indigo)' },
    { label: 'Real wages', start: 2019, values: prices.realWages.values, color: 'var(--moss)' },
  ];
  el.innerHTML = `${pageHead('Prices & pay', 'After 30 quiet years, prices are moving', `Consumer prices rose <b>${prices.cpi.values.at(-1)}%</b> in 2024, the third year in a row above the Bank of Japan's 2% target. Spring pay deals reached <b>${prices.springRaise.values.at(-1)}%</b> in 2025, the largest since 1991.`)}
  <div class="kpis">
    ${kpi(r(prices.cpi), { goodWhenDown: true })}${kpi(r(prices.nominalWages))}${kpi(r(prices.realWages))}${kpi(r(prices.springRaise))}
  </div>
  <div class="grid2">
    ${panel({ title: 'Inflation since 1980', sub: 'Yearly change in consumer prices, %', src: `${prices.SRC_CPI}, 1980–2024`, tools: toggle('span', [['all', '1980–2024'], ['recent', 'Last 10 years']], 'all'), body: `<div id="cpi-chart">${lineChart([{ label: 'CPI', start: FIRST, values: prices.cpi.values, color: 'var(--accent)' }], { height: 240, unit: '%', area: true })}</div>` })}
    ${panel({ title: 'What is a yen worth?', sub: 'Carry an amount between any two years with the official CPI', src: `${prices.SRC_CPI}, all items, 1980–2024`, body: `
      <form class="calc" id="calc">
        <label>Amount (¥)<input id="amt" type="number" min="1" step="1" value="10000"></label>
        <label>From<select id="from">${range(1990)}</select></label>
        <label>To<select id="to">${range(LAST)}</select></label>
      </form>
      <p class="calc-out" id="calc-out" aria-live="polite">${calcText(10000, 1990, LAST)}</p>
      <p class="sub">Index chained from yearly averages; small rounding differences from the official 2020=100 index are possible.</p>` })}
  </div>
  <div class="grid2">
    ${panel({ title: 'Pay against prices', sub: 'Yearly change, %. Real wages fell in 2022–2024 as prices outran pay', src: 'SBJ CPI; MHLW Monthly Labour Survey, 2019–2024', body: lineChart(pay, { height: 220, unit: '%' }) + legend(pay) })}
    ${panel({ title: 'Spring wage settlements (shunto)', sub: 'Average raise agreed by Rengo unions, %', src: 'Rengo final tally, 2019–2025', body: columns(prices.springRaise, { height: 220, unit: '%', color: 'var(--indigo)' }) + `<p class="callout">Average monthly cash earnings: <b>${esc(yen(prices.avgMonthlyEarnings.value))}</b> in ${prices.avgMonthlyEarnings.year}.</p>` })}
  </div>`;

  const update = () => {
    const amount = Math.max(1, Number(el.querySelector('#amt').value) || 0);
    el.querySelector('#calc-out').innerHTML = calcText(amount, Number(el.querySelector('#from').value), Number(el.querySelector('#to').value));
  };
  el.querySelector('#calc').addEventListener('input', update);
  el.querySelector('#calc').addEventListener('submit', (e) => { e.preventDefault(); update(); });
  onToggle(el, 'span', (v) => {
    const from = v === 'recent' ? LAST - 9 : FIRST;
    el.querySelector('#cpi-chart').innerHTML = lineChart([{ label: 'CPI', start: FIRST, values: prices.cpi.values, color: 'var(--accent)' }], { height: 240, unit: '%', area: true, from });
  });
}
