// Economy: GDP and growth, what the economy makes, trade and public finance.
import * as eco from '../data/economy.js';
import { kpi, panel, pageHead, fact, toggle, onToggle } from '../ui.js';
import { lineChart, legend } from '../charts/line.js';
import { columns, hbars } from '../charts/bars.js';
import { num } from '../format.js';

const r = (s) => ({ ...s, route: 'economy' });

export function render(el) {
  const trade = [
    { label: 'Exports', start: eco.exportsSeries.start, values: eco.exportsSeries.values, color: 'var(--moss)' },
    { label: 'Imports', start: eco.importsSeries.start, values: eco.importsSeries.values, color: 'var(--accent)' },
  ];
  const balance = eco.exportsSeries.values.at(-1) - eco.importsSeries.values.at(-1);
  el.innerHTML = `${pageHead('Economy', 'The world’s fourth-largest economy, growing slowly', `Nominal GDP reached a record <b>¥${eco.nominalGdp.values.at(-1)} trillion</b> in 2024 as prices rose, while real output grew only ${eco.realGrowth.values.at(-1)}%.`)}
  <div class="kpis">
    ${kpi(r(eco.nominalGdp))}${kpi(r(eco.realGrowth))}${kpi(r(eco.exportsSeries))}${kpi(r(eco.importsSeries), { neutral: true })}
    ${fact({ label: 'GDP per head', value: `US$${eco.gdpPerCapitaUsd.value.toLocaleString('en')}`, year: eco.gdpPerCapitaUsd.year, source: eco.gdpPerCapitaUsd.source })}
    ${fact({ label: 'Bank of Japan policy rate', value: `${eco.policyRate.value}%`, year: 2025, source: eco.policyRate.source, note: `since ${eco.policyRate.since}` })}
  </div>
  <div class="grid2">
    ${panel({ title: 'GDP', sub: 'Switch between size and real growth', src: `${eco.SRC_SNA}, 2015–2024`, tools: toggle('gdp', [['growth', 'Real growth %'], ['size', 'Nominal ¥ tn']], 'growth'), body: `<div id="gdp-chart">${columns(eco.realGrowth, { unit: '%', height: 230 })}</div>` })}
    ${panel({ title: 'What the economy makes', sub: `Share of value added by industry, %, ${eco.sectors.year}`, src: `${eco.sectors.source}, ${eco.sectors.year}, rounded`, body: hbars(eco.sectors.items, { unit: '%', digits: 1, highlight: 'Manufacturing' }) })}
  </div>
  <div class="grid2">
    ${panel({ title: `Trade in goods: a ¥${num(Math.abs(balance), 1)} trillion deficit in 2024`, sub: '¥ trillion a year; the weak yen and energy prices pushed imports up in 2022', src: 'MoF Trade Statistics, 2019–2024', body: lineChart(trade, { height: 220, unit: '¥ tn', zero: false }) + legend(trade) })}
    ${panel({ title: 'Largest export markets', sub: `¥ trillion, ${eco.exportMarkets.year}`, src: `${eco.exportMarkets.source}, ${eco.exportMarkets.year}`, body: hbars(eco.exportMarkets.items, { unit: '¥ tn', color: 'var(--moss)' }) + `<p class="callout">Government gross debt: <b>${eco.publicDebt.value}% of GDP</b> (${eco.publicDebt.year}, ${eco.publicDebt.source}), the highest in the G7. See <a href="#/compare">Compare G7</a>.</p>` })}
  </div>`;

  onToggle(el, 'gdp', (v) => {
    el.querySelector('#gdp-chart').innerHTML = v === 'size'
      ? lineChart([{ label: 'Nominal GDP', start: eco.nominalGdp.start, values: eco.nominalGdp.values, color: 'var(--indigo)' }], { height: 230, unit: '¥ tn', zero: false, area: true })
      : columns(eco.realGrowth, { unit: '%', height: 230 });
  });
}
