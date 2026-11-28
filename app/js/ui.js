// Building blocks every page uses: headline cards, panels with a source line, page headers.
import { esc, num, change, digitsOf } from './format.js';
import { sparkline } from './charts/shapes.js';
import { latest } from './data/catalogue.js';

// A KPI card for a time series: latest value, change on the year before, sparkline, source and year.
export function kpi(series, opts = {}) {
  const { year, value } = latest(series);
  const ch = change(series);
  const tone = opts.goodWhenDown ? { up: 'bad', down: 'good', flat: 'flat' }[ch.tone] : opts.neutral ? 'flat' : { up: 'good', down: 'bad', flat: 'flat' }[ch.tone];
  const shown = opts.format ? opts.format(value) : num(value, digitsOf(series.values));
  return `<a class="kpi" href="#/${series.route ?? opts.route ?? ''}">
    <span class="kpi-l">${esc(opts.label ?? series.label)}</span>
    <span class="kpi-v">${shown}<small>${esc(opts.unit ?? series.unit)}</small></span>
    <span class="kpi-row"><span class="chg ${tone}">${ch.label}</span>${sparkline(series.values.slice(-10), 'var(--accent)')}</span>
    <span class="src">${esc(series.source)} · ${year}</span></a>`;
}

// A fact card for a single figure (no series behind it).
export function fact(f) {
  return `<div class="fact"><span class="kpi-l">${esc(f.label)}</span><span class="fact-v">${esc(f.value)}</span>
    <span class="src">${esc(f.source)} · ${f.year}${f.note ? ` · ${esc(f.note)}` : ''}</span></div>`;
}

export function panel({ title, sub = '', src = '', body, cls = '', tools = '' }) {
  return `<section class="panel ${cls}"><header class="ph"><div><h3>${esc(title)}</h3>${sub ? `<p class="sub">${sub}</p>` : ''}</div>${tools}</header>
    <div class="pb">${body}</div>${src ? `<p class="src">Source: ${esc(src)}</p>` : ''}</section>`;
}

export function pageHead(kicker, title, lede) {
  return `<header class="page-h"><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><p class="lede">${lede}</p></header>`;
}

// Segmented buttons; the active one carries aria-pressed. Pages listen for clicks on [data-opt].
export function toggle(name, options, active) {
  return `<div class="seg" role="group" data-toggle="${name}">${options.map(([v, label]) => `<button type="button" data-opt="${v}" aria-pressed="${v === active}">${esc(label)}</button>`).join('')}</div>`;
}

// Wire a toggle: call onPick(value) and move aria-pressed when a button is clicked.
export function onToggle(root, name, onPick) {
  const seg = root.querySelector(`[data-toggle="${name}"]`);
  seg?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-opt]');
    if (!b) return;
    seg.querySelectorAll('[data-opt]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    onPick(b.dataset.opt);
  });
}
