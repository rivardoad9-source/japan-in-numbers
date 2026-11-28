// Society: long lives, the tourism boom and how people live.
import * as soc from '../data/society.js';
import * as pop from '../data/population.js';
import { kpi, panel, pageHead, fact } from '../ui.js';
import { columns, hbars } from '../charts/bars.js';

export function render(el) {
  el.innerHTML = `${pageHead('Society', 'Long lives, small households, record visitors', `Women in Japan live to <b>${pop.lifeExpectancy.women}</b> on average and men to <b>${pop.lifeExpectancy.men}</b>. A record ${soc.visitors.values.at(-1)} million foreign visitors came in 2024.`)}
  <div class="kpis">
    ${kpi({ ...soc.visitors, route: 'society' })}
    ${fact({ label: 'Life expectancy, women', value: `${pop.lifeExpectancy.women} years`, year: pop.lifeExpectancy.year, source: pop.lifeExpectancy.source })}
    ${fact({ label: 'Life expectancy, men', value: `${pop.lifeExpectancy.men} years`, year: pop.lifeExpectancy.year, source: pop.lifeExpectancy.source })}
    ${soc.facts.slice(0, 3).map(fact).join('')}
  </div>
  <div class="grid2">
    ${panel({ title: 'Foreign visitor arrivals', sub: 'Millions a year: borders closed in 2020–22, then a record in 2024', src: 'JNTO, 2015–2024', body: columns(soc.visitors, { height: 230, unit: 'million', color: 'var(--indigo)' }) })}
    ${panel({ title: 'Life expectancy at birth', sub: `Years, ${pop.lifeExpectancy.year}`, src: `${pop.lifeExpectancy.source}, ${pop.lifeExpectancy.year}`, body: hbars([['Women', pop.lifeExpectancy.women], ['Men', pop.lifeExpectancy.men]], { unit: 'years', digits: 2, max: 90 }) + `<div class="facts">${soc.facts.slice(3).map(fact).join('')}</div>` })}
  </div>`;
}
