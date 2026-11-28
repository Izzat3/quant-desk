// Small SVG charts and a shared hover tooltip (v3). One axis per chart, thin marks with 4px rounded ends
// anchored to the baseline, a 2px surface gap between stacked fills, recessive grid, text in text inks.
import { esc } from './util.js';

const niceMax = (v) => {
  if (v <= 0) return 30;
  const steps = [15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 480, 600, 900, 1200];
  return steps.find((s) => s >= v) || Math.ceil(v / 600) * 600;
};
// rounded top, square bottom
const topBar = (x, y, w, h, r = 4) => {
  if (h <= 0) return '';
  r = Math.min(r, h, w / 2);
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
};

/**
 * Stacked columns. rows: [{label, tip, v:[a,b,...]}] values in the same unit; series: [{color}] bottom to top.
 * Returns an SVG string that scales to its container width.
 */
export function stackedColumns(rows, series, { width = 560, height = 210, unit = '', fmt = (v) => String(Math.round(v)), labelEvery = 2, max } = {}) {
  const W = width, H = height, L = 30, R = 4, T = 12, B = 22;
  const pw = W - L - R, ph = H - T - B;
  const tot = rows.map((r) => r.v.reduce((a, b) => a + b, 0));
  const top = max || niceMax(Math.max(...tot, 0));
  const y = (v) => T + ph - (v / top) * ph;
  const slot = pw / rows.length;
  const bw = Math.max(6, Math.min(18, slot * 0.52));
  let g = '';
  for (let i = 0; i <= 3; i++) {
    const v = (top / 3) * i; const yy = y(v).toFixed(1);
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" class="grid${i === 0 ? ' base' : ''}"/><text x="${L - 8}" y="${(+yy + 4).toFixed(1)}" class="ax" text-anchor="end">${esc(fmt(v))}</text>`;
  }
  let bars = '', hits = '', labels = '';
  rows.forEach((r, i) => {
    const x = L + slot * i + (slot - bw) / 2;
    let acc = 0;
    const segs = r.v.map((v, si) => ({ v, si })).filter((s) => s.v > 0);
    segs.forEach((s, k) => {
      const y0 = y(acc), y1 = y(acc + s.v);
      const gap = k > 0 ? 2 : 0; // surface gap between stacked fills
      const h = Math.max(0, y0 - y1 - gap);
      const isTop = k === segs.length - 1;
      bars += isTop ? `<path d="${topBar(x, y1, bw, h)}" fill="${series[s.si].color}"/>` : `<rect x="${x}" y="${y1 + 0}" width="${bw}" height="${h}" fill="${series[s.si].color}"/>`;
      acc += s.v;
    });
    if (r.label && (i % labelEvery === (rows.length - 1) % labelEvery)) labels += `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 6}" class="ax" text-anchor="middle">${esc(r.label)}</text>`;
    hits += `<rect x="${(L + slot * i).toFixed(1)}" y="${T}" width="${slot.toFixed(1)}" height="${ph}" class="hit" data-tip="${esc(r.tip || '')}"/>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" style="--w:${W}" role="img" aria-label="${esc(unit)}">${g}${bars}${labels}${hits}</svg>`;
}

/** Horizontal bars as HTML rows: items [{name, value, label, color, tip, sub}] */
export function hbars(items, { max } = {}) {
  const top = max || Math.max(...items.map((x) => x.value), 0) || 1;
  return `<div class="hbars">${items.map((x) => `<div class="hb" data-tip="${esc(x.tip || '')}" tabindex="0"><span class="hb-n">${x.name}</span><span class="hb-t"><i style="width:${Math.max(x.value > 0 ? 2 : 0, (x.value / top) * 100).toFixed(1)}%;background:${x.color}"></i></span><span class="hb-v">${esc(x.label)}${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</span></div>`).join('')}</div>`;
}

/** Grouped lines: weeks on x, one line per person. series [{name,color,v:[...]}], labels [..] */
export function lines(series, labels, { width = 560, height = 210, fmt = (v) => String(v), max, tipFmt } = {}) {
  const W = width, H = height, L = 34, R = 10, T = 14, B = 24;
  const pw = W - L - R, ph = H - T - B;
  const all = series.flatMap((s) => s.v.filter((v) => v != null));
  const top = max || niceMax(Math.max(...all, 0));
  const n = labels.length;
  const x = (i) => L + (n === 1 ? pw / 2 : (pw * i) / (n - 1));
  const y = (v) => T + ph - (v / top) * ph;
  let g = '';
  for (let i = 0; i <= 3; i++) {
    const v = (top / 3) * i; const yy = y(v).toFixed(1);
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" class="grid${i === 0 ? ' base' : ''}"/><text x="${L - 8}" y="${(+yy + 4).toFixed(1)}" class="ax" text-anchor="end">${esc(fmt(v))}</text>`;
  }
  const xl = labels.map((l, i) => (i % 2 === (n - 1) % 2 ? `<text x="${x(i).toFixed(1)}" y="${H - 6}" class="ax" text-anchor="middle">${esc(l)}</text>` : '')).join('');
  const paths = series.map((s) => {
    const pts = s.v.map((v, i) => (v == null ? null : [x(i), y(v)]));
    let d = ''; let pen = false;
    pts.forEach((p) => { if (!p) { pen = false; return; } d += `${pen ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`; pen = true; });
    const last = pts.map((p, i) => [p, i]).filter(([p]) => p).pop();
    return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${last ? `<circle cx="${last[0][0].toFixed(1)}" cy="${last[0][1].toFixed(1)}" r="4" fill="${s.color}" class="ringed"/>` : ''}`;
  }).join('');
  const slot = pw / Math.max(1, n - 1);
  const hits = labels.map((l, i) => {
    const tip = [l, ...series.map((s) => `${s.name}: ${s.v[i] == null ? '—' : (tipFmt || fmt)(s.v[i])}`)].join('\n');
    return `<rect x="${(x(i) - slot / 2).toFixed(1)}" y="${T}" width="${slot.toFixed(1)}" height="${ph}" class="hit" data-tip="${esc(tip)}"/>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" style="--w:${W}" role="img">${g}${xl}${paths}${hits}</svg>`;
}

export const legend = (items) => `<div class="legend">${items.map((x) => `<span><i style="background:${x.color}"></i>${x.name}</span>`).join('')}</div>`;

// One floating tooltip for any [data-tip] inside root. Works with mouse, touch (tap) and keyboard focus.
export function mountTips(root) {
  let tip = document.getElementById('qd-tip');
  if (!tip) { tip = document.createElement('div'); tip.id = 'qd-tip'; tip.className = 'qtip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true; document.body.appendChild(tip); }
  const show = (el, x, y) => {
    const s = el.getAttribute('data-tip'); if (!s) { tip.hidden = true; return; }
    tip.textContent = s; tip.hidden = false;
    const r = tip.getBoundingClientRect();
    let left = x + 14, top = y - r.height - 12;
    if (left + r.width > innerWidth - 8) left = x - r.width - 14;
    if (top < 8) top = y + 18;
    tip.style.left = `${Math.max(8, left)}px`; tip.style.top = `${top}px`;
  };
  const over = (e) => { const el = e.target.closest?.('[data-tip]'); if (!el || !root.contains(el)) { tip.hidden = true; return; } show(el, e.clientX, e.clientY); };
  const focus = (e) => { const el = e.target.closest?.('[data-tip]'); if (!el) return; const r = el.getBoundingClientRect(); show(el, r.left + r.width / 2, r.top); };
  const hide = () => { tip.hidden = true; };
  root.addEventListener('pointermove', over);
  root.addEventListener('pointerdown', over);
  root.addEventListener('pointerleave', hide);
  root.addEventListener('focusin', focus);
  root.addEventListener('focusout', hide);
  addEventListener('scroll', hide, { passive: true });
  return () => { root.removeEventListener('pointermove', over); root.removeEventListener('pointerdown', over); root.removeEventListener('pointerleave', hide); root.removeEventListener('focusin', focus); root.removeEventListener('focusout', hide); removeEventListener('scroll', hide); hide(); };
}
