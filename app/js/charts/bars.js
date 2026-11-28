// Bar charts: horizontal bars as HTML (labels stay sharp and wrap on a phone) and yearly columns as SVG.
import { esc, num, digitsOf } from '../format.js';

// items: [[label, value]]; opts: { unit, digits, highlight (label), max, color }
export function hbars(items, opts = {}) {
  const max = opts.max ?? Math.max(...items.map((i) => Math.abs(i[1])));
  const dg = opts.digits ?? digitsOf(items.map((i) => i[1]));
  return `<div class="hbars">${items.map(([label, v]) => `
    <div class="hbar${label === opts.highlight ? ' hi' : ''}">
      <span class="hb-label">${esc(label)}</span>
      <span class="hb-track"><span class="hb-fill" style="width:${((Math.abs(v) / max) * 100).toFixed(1)}%${opts.color ? `;background:${opts.color}` : ''}"></span></span>
      <span class="hb-val">${num(v, dg)}${opts.unit ? `<small>${esc(opts.unit)}</small>` : ''}</span>
    </div>`).join('')}</div>`;
}

// Yearly columns, negative values hang below the zero line. series: { start, values, label }; opts: { width, height, color, unit }
export function columns(series, opts = {}) {
  const W = opts.width ?? 640;
  const H = opts.height ?? 220;
  const pad = { l: 12, r: 12, t: 22, b: 26 };
  const vals = series.values;
  const hi = Math.max(0, ...vals);
  const lo = Math.min(0, ...vals);
  const bw = (W - pad.l - pad.r) / vals.length;
  const y = (v) => pad.t + ((hi - v) / (hi - lo || 1)) * (H - pad.t - pad.b);
  const dg = digitsOf(vals);
  const body = vals.map((v, i) => {
    const x = pad.l + i * bw + bw * 0.14;
    const top = Math.min(y(v), y(0));
    const h = Math.max(1, Math.abs(y(v) - y(0)));
    const ty = v >= 0 ? top - 5 : y(0) - 5; // a negative value is labelled above the zero line, clear of the year axis
    return `<rect class="col${v < 0 ? ' neg' : ''}" x="${x}" y="${top}" width="${bw * 0.72}" height="${h}" ${opts.color && v >= 0 ? `fill="${opts.color}"` : ''}><title>${series.start + i}: ${num(v, dg)} ${esc(opts.unit ?? '')}</title></rect>
      <text class="collabel" x="${x + bw * 0.36}" y="${ty}" text-anchor="middle">${num(v, dg)}</text>
      <text class="tick" x="${x + bw * 0.36}" y="${H - 7}" text-anchor="middle">${String(series.start + i).slice(vals.length > 8 ? 2 : 0)}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(series.label)}"><line class="grid zero" x1="${pad.l}" x2="${W - pad.r}" y1="${y(0)}" y2="${y(0)}"/>${body}</svg>`;
}
