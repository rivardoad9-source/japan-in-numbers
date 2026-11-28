// Compare G7: pick a measure, see Japan ranked beside the six other G7 economies.
import { COUNTRIES, measures, rankOfJapan } from '../data/compare.js';
import { panel, pageHead } from '../ui.js';
import { hbars } from '../charts/bars.js';
import { esc, num } from '../format.js';

function ranked(m) {
  return COUNTRIES.map((c, i) => [c, m.values[i]]).sort((a, b) => b[1] - a[1]);
}

export function render(el, params) {
  let current = measures.find((m) => m.id === params.get('m')) ?? measures[1];
  el.innerHTML = `${pageHead('Compare G7', 'Japan beside its peers', 'The oldest population and the longest lives in the G7, the lowest unemployment, and the heaviest public debt. Pick a measure.')}
  <div class="grid2 cmp">
    ${panel({ title: 'Choose a measure', body: `<div class="chips col" id="measures">${measures.map((m) => `<button type="button" data-m="${m.id}" aria-pressed="${m === current}">${esc(m.label)} <small>${esc(m.unit)}</small></button>`).join('')}</div>` })}
    <div id="cmp-out"></div>
  </div>
  <section class="panel"><header class="ph"><div><h3>All measures at a glance</h3><p class="sub">Japan's place among the seven (1 = highest value)</p></div></header>
    <div class="pb table-wrap"><table class="tbl"><thead><tr><th>Measure</th><th>Year</th>${COUNTRIES.map((c) => `<th>${esc(c)}</th>`).join('')}<th>Japan's place</th></tr></thead><tbody>
    ${measures.map((m) => `<tr><td>${esc(m.label)} <small>${esc(m.unit)}</small></td><td>${m.year}</td>${m.values.map((v, i) => `<td class="${i === 0 ? 'jp' : ''}">${num(v, 1)}</td>`).join('')}<td><b>${rankOfJapan(m)} of 7</b></td></tr>`).join('')}
    </tbody></table></div><p class="src">Sources: IMF WEO, OECD, UN World Population Prospects 2024; rounded.</p></section>`;

  const draw = () => {
    el.querySelector('#cmp-out').innerHTML = panel({
      title: `${current.label}, ${current.year}`,
      sub: `Japan is <b>${rankOfJapan(current)} of 7</b>${current.higher === 'better' ? ' (higher is better)' : current.higher === 'worse' ? ' (lower is better)' : ''}`,
      src: `${current.source}, ${current.year}`,
      body: hbars(ranked(current), { unit: current.unit, highlight: 'Japan' }),
    });
  };
  draw();
  el.querySelector('#measures').addEventListener('click', (e) => {
    const b = e.target.closest('[data-m]');
    if (!b) return;
    current = measures.find((m) => m.id === b.dataset.m);
    el.querySelectorAll('#measures [data-m]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    draw();
  });
}
