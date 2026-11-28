// Prefectures: tile map shaded by the chosen indicator, a region filter, a detail card and a sortable ranking.
import { prefectures, REGIONS, INDICATORS, SOURCE } from '../data/prefectures.js';
import { panel, pageHead, toggle, onToggle } from '../ui.js';
import { tileMap } from '../charts/tilemap.js';
import { hbars } from '../charts/bars.js';
import { esc, num } from '../format.js';

const nationalPop = prefectures.reduce((s, p) => s + p.pop, 0);

function rankOf(p, key) {
  return 1 + prefectures.filter((q) => q[key] > p[key]).length;
}

function detail(p) {
  return `<h4>${esc(p.name)} <small>${esc(REGIONS[p.region])}</small></h4>
    <dl class="dl">
      <dt>Population</dt><dd><b>${num(p.pop / 1000, 2)} million</b> · #${rankOf(p, 'pop')} of 47 · ${num((p.pop / nationalPop) * 100, 1)}% of Japan</dd>
      <dt>Aged 65+</dt><dd><b>${num(p.aged, 1)}%</b> · #${rankOf(p, 'aged')} oldest of 47 · Japan 29.3%</dd>
    </dl>`;
}

export function render(el, params) {
  const state = { key: params.get('show') === 'aged' ? 'aged' : 'pop', region: 'all', selected: params.get('p') || 'Tokyo' };
  el.innerHTML = `${pageHead('Prefectures', '47 prefectures, very different stories', `Tokyo alone holds ${num((prefectures.find((p) => p.name === 'Tokyo').pop / nationalPop) * 100, 1)}% of Japan's people; in Akita almost four in ten residents are over 65. Pick an indicator, a region or a prefecture.`)}
  <div class="grid2 pref">
    ${panel({ title: 'Map', sub: 'One tile per prefecture, placed roughly where it lies. Click a tile.', src: SOURCE, tools: toggle('ind', [['pop', 'Population'], ['aged', 'Aged 65+']], state.key), body: `
      <div class="chips" id="regions"><button type="button" data-r="all" aria-pressed="true">All regions</button>${REGIONS.map((r, i) => `<button type="button" data-r="${i}" aria-pressed="false">${esc(r)}</button>`).join('')}</div>
      <div id="map"></div>` })}
    <div class="stack">
      ${panel({ title: 'Selected prefecture', body: '<div id="detail"></div>' })}
      ${panel({ title: 'Ranking', sub: '<span id="rank-sub"></span>', src: SOURCE, body: '<div id="rank"></div>' })}
    </div>
  </div>`;

  const draw = () => {
    const ind = INDICATORS[state.key];
    const inRegion = (p) => state.region === 'all' || p.region === Number(state.region);
    el.querySelector('#map').innerHTML = tileMap(prefectures, { key: state.key, digits: ind.digits, selected: state.selected, scale: state.key === 'pop' ? 'log' : 'linear', dim: inRegion, legend: state.key === 'pop' ? 'fewer people' : 'younger' });
    el.querySelector('#detail').innerHTML = detail(prefectures.find((p) => p.name === state.selected));
    const list = prefectures.filter(inRegion).sort((a, b) => b[state.key] - a[state.key]).slice(0, 10);
    el.querySelector('#rank-sub').textContent = `Top ${list.length} by ${ind.label.toLowerCase()} (${state.key === 'pop' ? 'millions' : ind.unit})${state.region === 'all' ? '' : `, ${REGIONS[state.region]}`}`;
    el.querySelector('#rank').innerHTML = hbars(list.map((p) => [p.name, state.key === 'pop' ? p.pop / 1000 : p.aged]), { unit: state.key === 'pop' ? 'm' : '%', digits: state.key === 'pop' ? 2 : 1, highlight: state.selected });
  };
  draw();
  onToggle(el, 'ind', (v) => { state.key = v; draw(); });
  el.querySelector('#regions').addEventListener('click', (e) => {
    const b = e.target.closest('[data-r]');
    if (!b) return;
    state.region = b.dataset.r;
    el.querySelectorAll('#regions [data-r]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const first = prefectures.find((p) => state.region === 'all' || p.region === Number(state.region));
    if (state.region !== 'all') state.selected = first.name;
    draw();
  });
  const pick = (e) => {
    const t = e.target.closest('[data-pref]');
    if (!t || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    state.selected = t.dataset.pref;
    draw();
  };
  el.querySelector('#map').addEventListener('click', pick);
  el.querySelector('#map').addEventListener('keydown', pick);
}
