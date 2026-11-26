// Hand-rolled SVG charts — no library, no network. Every function takes
// plain data and returns an SVG string sized to its container.
const INDIGO = '#4f46e5';
const SLATE = '#475569';
const LIGHT = '#e2e8f0';
const TEAL = '#0d9488';
const AMBER = '#d97706';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Vertical bar chart with value labels.
export function barChart(rows, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 260;
  const padL = 192;
  const padB = 22;
  const padT = 8;
  const max = Math.max(...rows.map((r) => r.value));
  const bh = (h - padT - padB) / rows.length;
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">`;
  rows.forEach((r, i) => {
    const y = padT + i * bh;
    const bw = ((w - padL - 46) * r.value) / max;
    const fill = r.color || INDIGO;
    out += `<text x="${padL - 8}" y="${y + bh / 2 + 4}" text-anchor="end" font-size="12" fill="${SLATE}">${esc(r.label)}</text>`;
    out += `<rect x="${padL}" y="${y + 4}" width="${Math.max(bw, 2)}" height="${bh - 9}" rx="3" fill="${fill}"/>`;
    out += `<text x="${padL + bw + 6}" y="${y + bh / 2 + 4}" font-size="12" font-weight="600" fill="#0f172a">${r.value}%</text>`;
  });
  return out + '</svg>';
}

// Line chart for a yearly series; handles negative values.
export function lineChart(points, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 240;
  const padL = 38;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  const vals = points.map((p) => p.value);
  let lo = Math.min(0, ...vals);
  let hi = Math.max(...vals);
  if (hi - lo < 1) hi = lo + 1;
  const x = (i) => padL + ((w - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo);
  const zeroY = y(0);
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" style="width:100%;height:auto;display:block">`;
  out += `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="${LIGHT}" stroke-width="1"/>`;
  if (!opts.showValues) {
    out += `<text x="4" y="${y(hi) + 4}" font-size="11" fill="${SLATE}">${hi}%</text>`;
    out += `<text x="4" y="${y(lo) + 4}" font-size="11" fill="${SLATE}">${lo}%</text>`;
  }
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${d}" fill="none" stroke="${INDIGO}" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    out += `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="#fff" stroke="${INDIGO}" stroke-width="2"/>`;
    out += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${SLATE}">${p.label}</text>`;
    if (opts.showValues) {
      const anchor = i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle';
      const lx = i === 0 ? x(i) + 5 : i === points.length - 1 ? x(i) - 5 : x(i);
      out += `<text x="${lx}" y="${y(p.value) - 8}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="#0f172a">${p.value}%</text>`;
    }
  });
  return out + '</svg>';
}

// Population pyramid: male bars left, female right, by age band.
export function pyramid(rows, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 340;
  const mid = w / 2;
  const rowH = h / rows.length;
  const max = Math.max(...rows.flatMap((r) => [r.male, r.female]));
  const scale = (mid - 34) / max;
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Population pyramid" style="width:100%;height:auto;display:block">`;
  out += `<text x="${mid - 40}" y="12" text-anchor="end" font-size="11" font-weight="600" fill="${INDIGO}">Male %</text>`;
  out += `<text x="${mid + 40}" y="12" text-anchor="start" font-size="11" font-weight="600" fill="${TEAL}">Female %</text>`;
  rows.forEach((r, i) => {
    const y = 18 + i * rowH;
    const mh = rowH - 2;
    out += `<rect x="${mid - r.male * scale}" y="${y}" width="${r.male * scale}" height="${mh}" fill="${INDIGO}" opacity="0.85"/>`;
    out += `<rect x="${mid}" y="${y}" width="${r.female * scale}" height="${mh}" fill="${TEAL}" opacity="0.85"/>`;
    out += `<text x="${mid}" y="${y + mh / 2 + 4}" text-anchor="middle" font-size="10.5" fill="#0f172a">${r.band}</text>`;
  });
  return out + '</svg>';
}

// Simple horizontal share bars (age structure / HDI list).
export function shareBars(rows, opts = {}) {
  const w = opts.width || 560;
  const rowH = opts.rowH || 34;
  const h = rows.length * rowH + 6;
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Share bars" style="width:100%;height:auto;display:block">`;
  rows.forEach((r, i) => {
    const y = i * rowH;
    const bw = ((w - 170) * r.value) / (opts.max || 100);
    out += `<text x="0" y="${y + 19}" font-size="12" fill="${SLATE}">${esc(r.label)}</text>`;
    out += `<rect x="150" y="${y + 6}" width="${Math.max(bw, 2)}" height="16" rx="3" fill="${r.color || INDIGO}"/>`;
    out += `<text x="${150 + bw + 6}" y="${y + 19}" font-size="12" font-weight="600" fill="#0f172a">${r.display}</text>`;
  });
  return out + '</svg>';
}

export { AMBER, TEAL };
