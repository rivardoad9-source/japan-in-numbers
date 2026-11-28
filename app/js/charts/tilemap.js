// Tile map of the 47 prefectures: one square each, shaded by the chosen indicator, clickable (data-pref).
import { esc, num } from '../format.js';

const RAMP = ['#efe6d3', '#e3c9a3', '#d6a477', '#c77a50', '#b0502f', '#86321f'];

export function shade(value, lo, hi) {
  const t = Math.max(0, Math.min(0.999, (value - lo) / (hi - lo || 1)));
  return RAMP[Math.floor(t * RAMP.length)];
}

// prefs: [{ name, col, row, [key] }]; opts: { key, digits, selected, scale: 'log' | 'linear' }
// Short name that fits a tile: whole names up to 7 letters, longer ones cut with a dot (Kagoshima -> Kagosh.).
export const tileName = (name) => (name.length <= 7 ? name : `${name.slice(0, 6)}.`);

export function tileMap(prefs, opts) {
  const S = 54, G = 4;
  const vals = prefs.map((p) => p[opts.key]);
  const f = opts.scale === 'log' ? Math.log : (v) => v;
  const lo = f(Math.min(...vals)), hi = f(Math.max(...vals));
  const cols = 14, rows = 12;
  const tiles = prefs.map((p) => {
    const x = p.col * (S + G), y = p.row * (S + G);
    const fill = shade(f(p[opts.key]), lo, hi);
    const dark = RAMP.indexOf(fill) >= 3;
    return `<g class="tile${p.name === opts.selected ? ' sel' : ''}${opts.dim && !opts.dim(p) ? ' dim' : ''}" data-pref="${esc(p.name)}" tabindex="0" role="button" aria-label="${esc(p.name)}">
      <rect x="${x}" y="${y}" width="${S}" height="${S}" rx="5" fill="${fill}"/>
      <text x="${x + S / 2}" y="${y + 22}" text-anchor="middle" class="t-n${dark ? ' lt' : ''}">${esc(tileName(p.name))}</text>
      <text x="${x + S / 2}" y="${y + 40}" text-anchor="middle" class="t-v${dark ? ' lt' : ''}">${opts.key === 'pop' ? num(p.pop / 1000, 1) : num(p[opts.key], opts.digits)}</text>
      <title>${esc(p.name)}: ${num(p[opts.key], opts.digits)}</title></g>`;
  }).join('');
  const legend = RAMP.map((c, i) => `<rect x="${i * 30}" y="0" width="30" height="10" fill="${c}"/>`).join('');
  return `<svg class="chart tilemap" viewBox="0 0 ${cols * (S + G)} ${rows * (S + G)}" role="img" aria-label="Map of prefectures">${tiles}
    <g transform="translate(8 26)"><text class="tick" x="0" y="-6">${esc(opts.legend ?? 'low')}</text><text class="tick" x="180" y="-6" text-anchor="end">high</text>${legend}</g></svg>`;
}
