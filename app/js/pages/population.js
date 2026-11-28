// Population: the age pyramid with a "find your generation" slider, totals, births and deaths, fertility, residents from abroad.
import * as pop from '../data/population.js';
import { kpi, panel, pageHead } from '../ui.js';
import { lineChart, legend } from '../charts/line.js';
import { columns } from '../charts/bars.js';
import { pyramidChart } from '../charts/shapes.js';
import { num } from '../format.js';

const r = (s) => ({ ...s, route: 'population' });

function generationText(birthYear) {
  const p = pop.pyramid;
  const i = pop.bandForBirthYear(birthYear);
  const people = p.men[i] + p.women[i];
  const total = p.men.reduce((a, b) => a + b, 0) + p.women.reduce((a, b) => a + b, 0);
  return `Born in <b>${birthYear}</b>: aged ${p.year - birthYear} in ${p.year}, in the <b>${p.bands[i]}</b> band with <b>${num(people / 1000, 2)} million</b> people (${num((people / total) * 100, 1)}% of residents). ${p.women[i] > p.men[i] ? `Women outnumber men by ${num((p.women[i] - p.men[i]) / 1000, 2)} million.` : `Men outnumber women by ${num((p.men[i] - p.women[i]) / 1000, 2)} million.`}`;
}

export function render(el, params) {
  const birth = Number(params.get('born')) || 1975;
  const bd = [
    { label: 'Deaths', start: pop.deaths.start, values: pop.deaths.values, color: 'var(--ink)' },
    { label: 'Births', start: pop.births.start, values: pop.births.values, color: 'var(--accent)' },
  ];
  const gap = pop.deaths.values.at(-1) - pop.births.values.at(-1);
  el.innerHTML = `${pageHead('Population', 'A shrinking, ageing country', `Japan has lost ${num(128.06 - pop.total.values.at(-1), 2)} million people since 2010. In 2024 deaths exceeded births by <b>${num(gap, 0)} thousand</b>, and almost three in ten residents are 65 or older.`)}
  <div class="kpis">
    ${kpi(r(pop.total), { neutral: true })}${kpi(r(pop.births))}${kpi(r(pop.deaths), { goodWhenDown: true })}
    ${kpi(r(pop.fertility))}${kpi(r(pop.aged65), { neutral: true })}${kpi(r(pop.foreignResidents), { neutral: true })}
  </div>
  <div class="grid2">
    ${panel({ title: `Age pyramid, ${pop.pyramid.year}`, sub: 'Residents by 5-year age band, millions. Bands 65+ shaded darker.', src: `${pop.SRC_EST}, 1 Oct ${pop.pyramid.year}, rounded`, cls: 'tall', body: `
      <div class="gen"><label for="born">Find your generation: born in <output id="born-out">${birth}</output></label>
      <input id="born" type="range" min="1930" max="2024" value="${birth}"></div>
      <div id="pyr">${pyramidChart(pop.pyramid, pop.bandForBirthYear(birth))}</div>
      <p class="callout" id="gen-text">${generationText(birth)}</p>` })}
    <div class="stack">
      ${panel({ title: 'Births and deaths', sub: 'Thousands a year', src: `${pop.SRC_VITAL}, 2015–2024`, body: lineChart(bd, { height: 210, unit: 'thousand', zero: false }) + legend(bd) })}
      ${panel({ title: 'Children per woman', sub: 'Total fertility rate; about 2.07 keeps a population steady', src: `${pop.SRC_VITAL}, 2015–2024`, body: columns(pop.fertility, { height: 180, unit: 'births per woman' }) })}
    </div>
  </div>
  <div class="grid2">
    ${panel({ title: 'Total population', sub: 'Millions, 1 October', src: `${pop.SRC_EST}, 2010–2024`, body: lineChart([{ label: 'Population', start: pop.total.start, values: pop.total.values, color: 'var(--indigo)' }], { height: 200, unit: 'million', zero: false, area: true }) })}
    ${panel({ title: 'Foreign residents', sub: 'Millions at year-end; a record 3.77 million in 2024', src: 'Immigration Services Agency, 2015–2024', body: columns(pop.foreignResidents, { height: 200, unit: 'million', color: 'var(--moss)' }) })}
  </div>`;

  const slider = el.querySelector('#born');
  slider.addEventListener('input', () => {
    const y = Number(slider.value);
    el.querySelector('#born-out').textContent = y;
    el.querySelector('#pyr').innerHTML = pyramidChart(pop.pyramid, pop.bandForBirthYear(y));
    el.querySelector('#gen-text').innerHTML = generationText(y);
  });
}
