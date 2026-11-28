// Line chart as an SVG string: one or more yearly series on shared axes, gridlines, a zero line when the data
// crosses zero, labelled last points, and a hover title on every point.
import { esc, num, digitsOf } from '../format.js';

function niceStep(range, ticks) {
  const raw = range / ticks;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const f = raw / mag;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * mag;
}

// lines: [{ label, start, values, color }]; opts: { width, height, unit, ticks, from, to, area, markYear }
// Pick `width` close to the width the chart is shown at, so its text stays at its CSS size.
export function lineChart(lines, opts = {}) {
  const W = opts.width ?? 640;
  const H = opts.height ?? 260;
  const pad = { l: 46, r: 64, t: 14, b: 28 };
  const from = opts.from ?? Math.min(...lines.map((s) => s.start));
  const to = opts.to ?? Math.max(...lines.map((s) => s.start + s.values.length - 1));
  const pts = lines.map((s) => s.values.map((v, i) => [s.start + i, v]).filter(([y]) => y >= from && y <= to));
  const all = pts.flat().map((p) => p[1]);
  let lo = Math.min(...all, opts.zero === false ? Infinity : 0);
  let hi = Math.max(...all);
  if (opts.zero === false) lo = Math.min(...all);
  const step = niceStep(hi - lo || 1, opts.ticks ?? 4);
  lo = Math.floor(lo / step) * step;
  hi = Math.ceil(hi / step) * step;
  const x = (yr) => pad.l + ((yr - from) / Math.max(to - from, 1)) * (W - pad.l - pad.r);
  const y = (v) => pad.t + (1 - (v - lo) / (hi - lo || 1)) * (H - pad.t - pad.b);
  const d = (String(+step.toFixed(6)).split('.')[1] || '').length;
  let g = '';
  for (let v = lo; v <= hi + step / 2; v += step) {
    g += `<line class="grid${Math.abs(v) < step / 1e6 ? ' zero' : ''}" x1="${pad.l}" x2="${W - pad.r}" y1="${y(v)}" y2="${y(v)}"/>`;
    g += `<text class="tick" x="${pad.l - 6}" y="${y(v) + 4}" text-anchor="end">${num(v, d)}</text>`;
  }
  const span = to - from;
  const every = span > 30 ? 10 : span > 14 ? 5 : span > 8 ? 2 : 1;
  for (let yr = from; yr <= to; yr++) {
    const onStep = (yr - from) % every === 0 && (to - yr >= every / 2 + 0.5 || yr === to || every === 1);
    if (onStep || yr === to) g +=`<text class="tick" x="${x(yr)}" y="${H - 8}" text-anchor="middle">${yr}</text>`;
  }
  if (opts.markYear) g += `<line class="mark" x1="${x(opts.markYear)}" x2="${x(opts.markYear)}" y1="${pad.t}" y2="${H - pad.b}"/>`;
  const placed = [];
  lines.forEach((s, k) => {
    const p = pts[k];
    if (!p.length) return;
    const dg = digitsOf(s.values);
    const path = p.map(([yr, v], i) => `${i ? 'L' : 'M'}${x(yr).toFixed(1)},${y(v).toFixed(1)}`).join('');
    if (opts.area && lines.length === 1) {
      g += `<path class="area" fill="${s.color}" d="${path}L${x(p.at(-1)[0])},${y(Math.max(lo, 0))}L${x(p[0][0])},${y(Math.max(lo, 0))}Z"/>`;
    }
    g += `<path class="line" stroke="${s.color}" d="${path}"/>`;
    g += p.map(([yr, v]) => `<circle class="pt" cx="${x(yr)}" cy="${y(v)}" r="${p.length > 20 ? 2 : 3.2}" fill="${s.color}"><title>${esc(s.label)} ${yr}: ${num(v, dg)} ${esc(opts.unit ?? '')}</title></circle>`).join('');
    const [ly, lv] = p.at(-1);
    // Nudge an end label down until it clears the labels already placed, so close lines stay readable.
    // A higher value moves up, a lower one down, so labels keep the order of their lines.
    let ty = y(lv) + 5;
    for (let n = 0; n < 6; n++) {
      const hit = placed.find((q) => Math.abs(q.ty - ty) < 15);
      if (!hit) break;
      ty = lv > hit.v ? hit.ty - 15 : hit.ty + 15;
    }
    placed.push({ ty, v: lv });
    g += `<text class="endlabel" x="${x(ly) + 7}" y="${ty}" fill="${s.color}">${num(lv, dg)}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title ?? lines.map((s) => s.label).join(', '))}">${g}</svg>`;
}

export function legend(lines) {
  return `<div class="legend">${lines.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.label)}</span>`).join('')}</div>`;
}
