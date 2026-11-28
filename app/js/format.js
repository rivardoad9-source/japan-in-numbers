// Number and text formatting shared by every page.

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function num(v, digits = 1) {
  return Number(v).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function signed(v, digits = 1) {
  const s = num(Math.abs(v), digits);
  return v > 0 ? `+${s}` : v < 0 ? `−${s}` : s;
}

export const yen = (v) => `¥${Math.round(v).toLocaleString('en-US')}`;

// Digits a series' values are written with (1.15 -> 2, 123.8 -> 1, 727 -> 0).
export function digitsOf(values) {
  return values.reduce((d, v) => Math.max(d, (String(v).split('.')[1] || '').length), 0);
}

// "+0.4 pp" or "−2.1%" change between the last two values, with a tone for colouring.
export function change(series) {
  const v = series.values;
  const a = v[v.length - 2];
  const b = v[v.length - 1];
  const pointsUnit = series.unit.includes('%') || series.unit === 'ratio' || series.unit.includes('per');
  const d = pointsUnit ? b - a : ((b - a) / a) * 100;
  const label = pointsUnit ? `${signed(d, digitsOf(v) || 1)}${series.unit === '%' || series.unit.includes('%') ? ' pp' : ''}` : `${signed(d, 1)}%`;
  return { delta: d, label, tone: d > 0 ? 'up' : d < 0 ? 'down' : 'flat' };
}
