// Data: every series on the site, chosen from a list, shown as a chart and a table, downloadable as CSV.
import { catalogue, byId, toCsv } from '../data/catalogue.js';
import { panel, pageHead } from '../ui.js';
import { lineChart } from '../charts/line.js';
import { esc, num, digitsOf } from '../format.js';

export function render(el, params) {
  let s = byId(params.get('s')) ?? catalogue[0];
  const topics = [...new Set(catalogue.map((x) => x.topic))];
  el.innerHTML = `${pageHead('Data', `${catalogue.length} official series, ready to use`, 'Choose a series to see it as a chart and a table, then download it as CSV. Every file names its unit and publisher.')}
  <div class="grid2 data">
    ${panel({ title: 'Series', body: `<label class="field">Search<input id="filter" placeholder="e.g. wages"></label><div id="list" class="series-list">${topics.map((t) => `<h4>${esc(t)}</h4>${catalogue.filter((x) => x.topic === t).map((x) => `<button type="button" data-s="${x.id}" aria-pressed="${x === s}">${esc(x.label)} <small>${x.start}–${x.start + x.values.length - 1}</small></button>`).join('')}`).join('')}</div>` })}
    <div id="series"></div>
  </div>`;

  const draw = () => {
    const dg = digitsOf(s.values);
    el.querySelector('#series').innerHTML = panel({
      title: s.label, sub: `${esc(s.unit)}${s.note ? ` · ${esc(s.note)}` : ''}`, src: `${s.source}, ${s.start}–${s.start + s.values.length - 1}`,
      tools: `<button type="button" class="btn" id="csv">Download CSV</button>`,
      body: lineChart([{ label: s.label, start: s.start, values: s.values, color: 'var(--accent)' }], { height: 220, unit: s.unit, zero: s.values.some((v) => v < 0) ? true : false })
        + `<div class="table-wrap"><table class="tbl"><thead><tr><th>Year</th>${s.values.map((_, i) => `<th>${s.start + i}</th>`).join('')}</tr></thead><tbody><tr><td>${esc(s.unit)}</td>${s.values.map((v) => `<td>${num(v, dg)}</td>`).join('')}</tr></tbody></table></div>
        <p class="sub"><a href="#/${s.route}">Read about it on the ${esc(s.topic)} page →</a></p>`,
    });
    el.querySelector('#csv').addEventListener('click', () => {
      const url = URL.createObjectURL(new Blob([toCsv(s)], { type: 'text/csv' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: `japan-${s.id}.csv` });
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  };
  draw();
  el.querySelector('#list').addEventListener('click', (e) => {
    const b = e.target.closest('[data-s]');
    if (!b) return;
    s = byId(b.dataset.s);
    el.querySelectorAll('#list [data-s]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    draw();
  });
  el.querySelector('#filter').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    el.querySelectorAll('#list [data-s]').forEach((b) => { b.hidden = q && !b.textContent.toLowerCase().includes(q); });
  });
}
