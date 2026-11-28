// Small chart shapes: sparkline for KPI cards, donut for shares, population pyramid.
import { esc, num } from '../format.js';

export function sparkline(values, color = 'var(--ink)') {
  const W = 96, H = 30;
  const lo = Math.min(...values), hi = Math.max(...values);
  const p = values.map((v, i) => `${((i / (values.length - 1)) * (W - 4) + 2).toFixed(1)},${(H - 3 - ((v - lo) / (hi - lo || 1)) * (H - 6)).toFixed(1)}`);
  const [lx, ly] = p.at(-1).split(',');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${p.join(' ')}" stroke="${color}"/><circle cx="${lx}" cy="${ly}" r="2.6" fill="${color}"/></svg>`;
}

// items: [[label, pct]] summing to ~100; colors: one per item.
export function donut(items, colors, centre = '') {
  const R = 52, r = 32, C = 64;
  let a0 = -Math.PI / 2;
  const total = items.reduce((s, i) => s + i[1], 0);
  const arcs = items.map(([label, v], k) => {
    const a1 = a0 + (v / total) * Math.PI * 2;
    const big = a1 - a0 > Math.PI ? 1 : 0;
    const pt = (rad, a) => `${(C + rad * Math.cos(a)).toFixed(2)},${(C + rad * Math.sin(a)).toFixed(2)}`;
    const d = `M${pt(R, a0)}A${R},${R} 0 ${big} 1 ${pt(R, a1)}L${pt(r, a1)}A${r},${r} 0 ${big} 0 ${pt(r, a0)}Z`;
    a0 = a1;
    return `<path d="${d}" fill="${colors[k % colors.length]}"><title>${esc(label)}: ${num(v, 1)}%</title></path>`;
  }).join('');
  return `<svg class="donut" viewBox="0 0 128 128" role="img" aria-label="share chart">${arcs}<text x="64" y="69" text-anchor="middle" class="donut-c">${esc(centre)}</text></svg>`;
}

// Pyramid: men to the left, women to the right, oldest band on top; `hi` marks one band.
export function pyramidChart(p, hi = -1) {
  const W = 640, row = 17, top = 8, mid = W / 2, gap = 34;
  const n = p.bands.length;
  const max = Math.max(...p.men, ...p.women);
  const sx = (v) => (v / max) * (mid - gap - 50);
  let g = '';
  for (let i = 0; i < n; i++) {
    const yy = top + (n - 1 - i) * row;
    const cls = i === hi ? ' hi' : i >= 13 ? ' old' : '';
    g += `<rect class="pm${cls}" x="${mid - gap - sx(p.men[i])}" y="${yy}" width="${sx(p.men[i])}" height="${row - 3}"><title>Men ${p.bands[i]}: ${num(p.men[i] / 1000, 2)} million</title></rect>`;
    g += `<rect class="pw${cls}" x="${mid + gap}" y="${yy}" width="${sx(p.women[i])}" height="${row - 3}"><title>Women ${p.bands[i]}: ${num(p.women[i] / 1000, 2)} million</title></rect>`;
    g += `<text class="tick" x="${mid}" y="${yy + 11}" text-anchor="middle">${p.bands[i]}</text>`;
    if (i === hi) {
      g += `<text class="endlabel" x="${mid - gap - sx(p.men[i]) - 6}" y="${yy + 11}" text-anchor="end">${num(p.men[i] / 1000, 2)}m</text>`;
      g += `<text class="endlabel" x="${mid + gap + sx(p.women[i]) + 6}" y="${yy + 11}">${num(p.women[i] / 1000, 2)}m</text>`;
    }
  }
  const H = top + n * row + 22;
  g += `<text class="axis-t" x="${mid - gap}" y="${H - 4}" text-anchor="end">◀ Men</text><text class="axis-t" x="${mid + gap}" y="${H - 4}">Women ▶</text>`;
  return `<svg class="chart pyramid" viewBox="0 0 ${W} ${H}" role="img" aria-label="Population pyramid ${p.year}">${g}</svg>`;
}
