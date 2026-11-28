// Environment: greenhouse gases against the 2030 target, and where electricity comes from.
import * as soc from '../data/society.js';
import { kpi, panel, pageHead, fact } from '../ui.js';
import { lineChart } from '../charts/line.js';
import { hbars } from '../charts/bars.js';
import { donut } from '../charts/shapes.js';
import { num } from '../format.js';

const MIX_COLORS = ['#2b4a7a', '#3d3a36', '#d9a521', '#7b5ea7', '#4f8fb8', '#8a6a4f', '#5b7a4a', '#7fb3a6', '#b0502f', '#b9b0a0'];

export function render(el) {
  const base = soc.ghg.values[0];
  const now = soc.ghg.values.at(-1);
  const cut = ((base - now) / base) * 100;
  const renew = soc.powerMix.items.filter(([k]) => ['Solar', 'Hydro', 'Biomass', 'Wind', 'Geothermal'].includes(k)).reduce((s, i) => s + i[1], 0);
  el.innerHTML = `${pageHead('Environment', 'Emissions falling, fossil fuels still dominant', `Greenhouse gases in fiscal 2023 were <b>${num(cut, 1)}% below</b> fiscal 2013; the 2030 goal is a 46% cut. Renewables made about <b>${num(renew, 1)}%</b> of electricity in 2023.`)}
  <div class="kpis">
    ${kpi({ ...soc.ghg, route: 'environment' }, { goodWhenDown: true })}
    ${fact({ label: 'Cut since FY2013', value: `${num(cut, 1)}%`, year: 2023, source: 'Ministry of the Environment', note: 'target 46% by FY2030' })}
    ${fact({ label: 'Renewable electricity', value: `${num(renew, 1)}%`, year: soc.powerMix.year, source: soc.powerMix.source })}
    ${soc.facts.slice(6).map(fact).join('')}
  </div>
  <div class="grid2">
    ${panel({ title: 'Greenhouse gas emissions', sub: 'Mt CO₂-equivalent, fiscal years; red dot = the FY2030 target (46% below FY2013)', src: 'Ministry of the Environment GHG inventory, FY2013–FY2023', body: lineChart([
      { label: 'Emissions', start: soc.ghg.start, values: soc.ghg.values, color: 'var(--moss)' },
      { label: '2030 target', start: 2030, values: [Math.round(base * 0.54)], color: 'var(--accent)' },
    ], { height: 240, unit: 'Mt', zero: false, to: 2030 }) })}
    ${panel({ title: 'Electricity by source', sub: `% of power generated, ${soc.powerMix.year}`, src: `${soc.powerMix.source}, ${soc.powerMix.year}, rounded`, body: `<div class="mix">${donut(soc.powerMix.items, MIX_COLORS, `${num(renew, 0)}% renew.`)}${hbars(soc.powerMix.items, { unit: '%', digits: 1 })}</div>` })}
  </div>`;
  el.querySelectorAll('.mix .hb-fill').forEach((b, i) => { b.style.background = MIX_COLORS[i]; });
}
